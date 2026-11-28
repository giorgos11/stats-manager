"use server";

import {
  generateRoundRobinFixtures,
  TRoundRobinRounds,
} from "@/app/components/CreateFixturesAuto/CreateFixturesAuto.service";
import { isValidScore } from "@/domain/fixtures/isValidScore";
import { TStat, TStats } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import {
  ActionErrorCode,
  actionFailure,
  raiseActionError,
  toActionFailure,
} from "@/utils/actionErrors";
import { assertTableOwner } from "@/utils/authz";
import { prisma } from "@/utils/db";
import { revalidateFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import {
  getStatsByTableId,
  getUpdatedStats,
  revalidateStatsByTableId,
} from "@/utils/stats";
import { redirect } from "next/navigation";

export async function addFixture(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;
  const homeTeamId = formData.get("homeTeam") as string;
  const awayTeamId = formData.get("awayTeam") as string;

  await assertTableOwner(tableId);

  if (!homeTeamId || !awayTeamId || homeTeamId === awayTeamId) {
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
  const rounds = Number(formData.get("rounds")) as TRoundRobinRounds;

  const { user } = await assertTableOwner(tableId);

  if (rounds !== 1 && rounds !== 2) {
    return actionFailure({
      action: "addFixturesAuto",
      code: ActionErrorCode.VALIDATION,
      message: "Invalid rounds",
      context: { tableId, rounds },
    });
  }

  try {
    const existingFixturesCount = await prisma.fixtures.count({
      where: { tableId },
    });

    if (existingFixturesCount > 0) {
      return actionFailure({
        action: "addFixturesAuto",
        code: ActionErrorCode.CONFLICT,
        message: "Fixtures already exist",
        context: { tableId },
      });
    }

    const participants = await getParticipantsByTableId({ tableId });

    if (participants.length < 2) {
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
      rounds,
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

  const resultsByFixtureId: Record<
    string,
    { homeGoals: string; awayGoals: string }
  > = {};

  for (const [key, value] of formData.entries()) {
    if (key.startsWith("homeGoals_")) {
      const fixtureId = key.replace("homeGoals_", "");
      const current = resultsByFixtureId[fixtureId] ?? {
        homeGoals: "",
        awayGoals: "",
      };
      resultsByFixtureId[fixtureId] = {
        ...current,
        homeGoals: value as string,
      };
    }
    if (key.startsWith("awayGoals_")) {
      const fixtureId = key.replace("awayGoals_", "");
      const current = resultsByFixtureId[fixtureId] ?? {
        homeGoals: "",
        awayGoals: "",
      };
      resultsByFixtureId[fixtureId] = {
        ...current,
        awayGoals: value as string,
      };
    }
  }

  try {
    const validResults = Object.entries(resultsByFixtureId).filter(
      ([, { homeGoals, awayGoals }]) =>
        isValidScore(homeGoals) && isValidScore(awayGoals),
    );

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

    const runningStats = new Map<string, TStat[]>(
      stats.map((stat) => [stat.participantId, stat.stats as TStat[]]),
    );
    const updatedParticipantIds = new Set<string>();
    const appliedResults: Array<
      [string, { homeGoals: string; awayGoals: string }]
    > = [];

    for (const [fixtureId, goals] of validResults) {
      const fixture = fixturesById.get(fixtureId);
      if (!fixture) {
        continue;
      }

      if (fixture.homeGoals != null && fixture.awayGoals != null) {
        continue;
      }

      const updatedStats = getUpdatedStats({
        type: table.type as TTableType,
        homeParticipantStats: runningStats.get(fixture.homeTeamId),
        awayParticipantStats: runningStats.get(fixture.awayTeamId),
        homeGoals: goals.homeGoals,
        awayGoals: goals.awayGoals,
      });

      runningStats.set(fixture.homeTeamId, updatedStats.home);
      runningStats.set(fixture.awayTeamId, updatedStats.away);
      updatedParticipantIds.add(fixture.homeTeamId);
      updatedParticipantIds.add(fixture.awayTeamId);
      appliedResults.push([fixtureId, goals]);
    }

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
