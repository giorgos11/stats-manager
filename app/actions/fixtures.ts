"use server";

import {
  generateRoundRobinFixtures,
  TRoundRobinRounds,
} from "@/app/components/CreateFixturesAuto/CreateFixturesAuto.service";
import { TStat, TStats } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
import { prisma } from "@/utils/db";
import { revalidateFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import {
  getStatsByTableId,
  getUpdatedStats,
  revalidateStatsByTableId,
} from "@/utils/stats";
import { getTableById, getUserTables } from "@/utils/tables";
import { Tables } from "@prisma/client";
import { redirect } from "next/navigation";

export async function addFixture(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;
  const homeTeamId = formData.get("homeTeam") as string;
  const awayTeamId = formData.get("awayTeam") as string;

  const user = await getUserByClerkID();
  if (!user) {
    throw new Error("User don't found");
  }

  const tables = await getUserTables();

  const isTableOwner = !!tables.find((table) => table.id === tableId);

  if (!isTableOwner) {
    console.error("Not table owner");
    throw new Error("Not table owner");
  }

  if (homeTeamId === awayTeamId) {
    throw new Error("errorMessages.wrongFixture");
  }

  const data = {
    homeTeamId,
    awayTeamId,
    tableId,
  };

  try {
    await prisma.fixtures.create({ data });
    await revalidateFixturesByTableId({ tableId });
    return "success";
  } catch (error) {
    console.error("Error creating fixture:", error);
    return "error";
  }
}

export async function addFixturesAuto(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;
  const rounds = Number(formData.get("rounds")) as TRoundRobinRounds;

  const user = await getUserByClerkID();
  if (!user) {
    throw new Error("User don't found");
  }

  const tables = await getUserTables();
  const isTableOwner = !!tables.find((table) => table.id === tableId);

  if (!isTableOwner) {
    console.error("Not table owner");
    throw new Error("Not table owner");
  }

  if (rounds !== 1 && rounds !== 2) {
    return "error";
  }

  try {
    const existingFixturesCount = await prisma.fixtures.count({
      where: { tableId },
    });

    if (existingFixturesCount > 0) {
      return "error";
    }

    const participants = await getParticipantsByTableId({ tableId });

    if (participants.length < 2) {
      return "error";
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
    console.error("Error creating fixtures:", error);
    return "error";
  }
  redirect(`/${user?.username ?? user?.url}/${tableId}`);
}

export async function addResults(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;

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
      ([, { homeGoals, awayGoals }]) => {
        if (homeGoals === "" || awayGoals === "") {
          return false;
        }
        if (isNaN(Number(homeGoals)) || isNaN(Number(awayGoals))) {
          return false;
        }
        return true;
      },
    );

    if (validResults.length === 0) {
      return "success";
    }

    const table = (await getTableById({ tableId })) as Tables;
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

    for (const [fixtureId, goals] of validResults) {
      const fixture = fixturesById.get(fixtureId);
      if (!fixture) {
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
    }

    const fixturesUpdates = validResults.map(([fixtureId, goals]) =>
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
    console.error("Error on fixtures update", error);
    return "error";
  }
}
