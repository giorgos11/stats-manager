"use server";

import { applyResultsToStandings } from "@/features/fixtures/domain/applyResultsToStandings";
import {
  canAutoGenerateFixtures,
  isValidFixturePairing,
} from "@/features/fixtures/domain/fixtureInvariants";
import {
  generateRoundRobinFixtures,
  type TRoundRobinRounds,
} from "@/features/fixtures/domain/generateRoundRobinFixtures";
import {
  filterValidResultEntries,
  parseResultsFormEntries,
} from "@/features/fixtures/domain/parseResultsForm";
import { TStat, TStats } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import {
  ActionErrorCode,
  actionFailure,
  raiseActionError,
  toActionFailure,
} from "@/lib/actionErrors";
import { assertTableOwner } from "@/lib/authz";
import { prisma } from "@/services/db";
import { revalidateFixturesByTableId } from "@/lib/fixtures";
import { getParticipantsByTableId } from "@/lib/participants";
import { getStatsByTableId, revalidateStatsByTableId } from "@/lib/stats";
import { redirect } from "next/navigation";

export async function addFixture(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;
  const homeTeamId = formData.get("homeTeam") as string;
  const awayTeamId = formData.get("awayTeam") as string;

  await assertTableOwner(tableId);

  if (!isValidFixturePairing({ homeTeamId, awayTeamId })) {
    raiseActionError({
      action: "addFixture",
      code: ActionErrorCode.VALIDATION,
      message: "errorMessages.wrongFixture",
      context: { tableId, homeTeamId, awayTeamId },
    });
  }

  const teamsOnTable = await prisma.participant.count({
    where: {
      tableId,
      id: { in: [homeTeamId, awayTeamId] },
    },
  });

  if (teamsOnTable !== 2) {
    raiseActionError({
      action: "addFixture",
      code: ActionErrorCode.VALIDATION,
      message: "errorMessages.wrongFixture",
      context: { tableId, homeTeamId, awayTeamId },
    });
  }

  try {
    await prisma.fixtures.create({
      data: {
        homeTeamId,
        awayTeamId,
        tableId,
      },
    });
    await revalidateFixturesByTableId({ tableId });
    return "success";
  } catch (error) {
    return toActionFailure("addFixture", error, { tableId });
  }
}

export async function addFixturesAuto(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;
  const rounds = Number(formData.get("rounds"));

  const { user } = await assertTableOwner(tableId);

  try {
    const existingFixturesCount = await prisma.fixtures.count({
      where: { tableId },
    });
    const participants = await getParticipantsByTableId({ tableId });

    const canGenerate = canAutoGenerateFixtures({
      rounds,
      existingFixturesCount,
      participantCount: participants.length,
    });

    if (!canGenerate.ok) {
      if (canGenerate.reason === "rounds") {
        return actionFailure({
          action: "addFixturesAuto",
          code: ActionErrorCode.VALIDATION,
          message: "Invalid rounds",
          context: { tableId, rounds },
        });
      }
      if (canGenerate.reason === "exists") {
        return actionFailure({
          action: "addFixturesAuto",
          code: ActionErrorCode.CONFLICT,
          message: "Fixtures already exist",
          context: { tableId },
        });
      }
      return actionFailure({
        action: "addFixturesAuto",
        code: ActionErrorCode.VALIDATION,
        message: "Need at least two participants",
        context: { tableId, participantCount: participants.length },
      });
    }

    const fixtures = generateRoundRobinFixtures({
      participants,
      tableId,
      rounds: rounds as TRoundRobinRounds,
    });

    await prisma.fixtures.createMany({
      data: fixtures.map(({ homeTeamId, awayTeamId }) => ({
        homeTeamId,
        awayTeamId,
        tableId,
      })),
    });

    await revalidateFixturesByTableId({ tableId });
  } catch (error) {
    return toActionFailure("addFixturesAuto", error, { tableId });
  }
  redirect(`/${user.username ?? user.url}/${tableId}`);
}

export async function addResults(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;

  const { table } = await assertTableOwner(tableId);

  const stringEntries: Array<[string, string]> = [];
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      stringEntries.push([key, value]);
    }
  }

  const resultsByFixtureId = parseResultsFormEntries(stringEntries);

  try {
    const validResults = filterValidResultEntries(resultsByFixtureId);

    if (validResults.length === 0) {
      return "success";
    }

    const stats = (await getStatsByTableId({ tableId })) as TStats[];

    const fixtureIds = validResults.map(([id]) => id);
    const fixtures = await prisma.fixtures.findMany({
      where: { id: { in: fixtureIds }, tableId },
    });
    const fixturesById = new Map(
      fixtures.map((fixture) => [fixture.id, fixture]),
    );

    const initialStats = new Map<string, TStat[]>(
      stats.map((stat) => [stat.participantId, stat.stats as TStat[]]),
    );

    const { runningStats, updatedParticipantIds, appliedResults } =
      applyResultsToStandings({
        type: table.type as TTableType,
        fixturesById,
        validResults,
        initialStats,
      });

    if (appliedResults.length === 0) {
      return "success";
    }

    const fixturesUpdates = appliedResults.map(([fixtureId, goals]) =>
      prisma.fixtures.update({
        where: { id: fixtureId },
        data: { homeGoals: goals.homeGoals, awayGoals: goals.awayGoals },
      }),
    );

    const statsUpdates = [...updatedParticipantIds].map((participantId) =>
      prisma.stats.update({
        where: { tableId, participantId },
        data: { stats: runningStats.get(participantId) },
      }),
    );

    await Promise.all([...fixturesUpdates, ...statsUpdates]);

    await revalidateFixturesByTableId({ tableId });
    await revalidateStatsByTableId({ tableId });
    return "success";
  } catch (error) {
    return toActionFailure("addResults", error, { tableId });
  }
}
