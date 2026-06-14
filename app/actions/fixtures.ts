"use server";

import {
  generateRoundRobinFixtures,
  TRoundRobinRounds,
} from "@/app/components/CreateFixturesAuto/CreateFixturesAuto.service";
import { TStats } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
import { prisma } from "@/utils/db";
import { getFixtureById, revalidateFixturesByTableId } from "@/utils/fixtures";
import { getParticipantsByTableId } from "@/utils/participants";
import {
  getStatsByTableId,
  getUpdatedStats,
  revalidateStatsByTableId,
} from "@/utils/stats";
import { getTableById, getUserTables } from "@/utils/tables";
import { Fixtures, Tables } from "@prisma/client";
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

  const homeGoals: string[] = [];
  const awayGoals: string[] = [];
  const fixturesIds: string[] = [];

  for (const [key, value] of formData.entries()) {
    if (key.startsWith("homeGoals_")) {
      const fixtureId = key.replace("homeGoals_", "");

      fixturesIds.push(fixtureId);
      homeGoals.push(value as string);
    }
    if (key.startsWith("awayGoals_")) {
      awayGoals.push(value as string);
    }
  }

  try {
    let data: { [key: string]: { homeGoals: string; awayGoals: string } } = {};

    const fixturesUpdates = fixturesIds
      .map((fixtureId, index) => {
        if (homeGoals[index] === "" || awayGoals[index] === "") {
          return false;
        }
        if (
          isNaN(Number(homeGoals[index])) ||
          isNaN(Number(awayGoals[index]))
        ) {
          return false;
        }

        data = {
          ...data,
          [fixtureId]: {
            homeGoals: homeGoals[index],
            awayGoals: awayGoals[index],
          },
        };

        return prisma.fixtures.update({
          where: { id: fixtureId },
          data: { homeGoals: homeGoals[index], awayGoals: awayGoals[index] },
        });
      })
      .filter(Boolean);

    const table = (await getTableById({ tableId })) as Tables;
    const stats = (await getStatsByTableId({ tableId })) as TStats[];

    const participantsUpdatedStats = await Promise.all(
      Object.keys(data).map(async (id) => {
        const fixture = (await getFixtureById({ id })) as Fixtures;
        const homeParticipantStats = stats.find(
          (stat) => stat.participantId === fixture.homeTeamId,
        )?.stats;
        const awayParticipantStats = stats.find(
          (stat) => stat.participantId === fixture.awayTeamId,
        )?.stats;

        const updatedStats = getUpdatedStats({
          type: table.type as TTableType,
          homeParticipantStats,
          awayParticipantStats,
          homeGoals: data[id].homeGoals,
          awayGoals: data[id].awayGoals,
        });

        return {
          ...updatedStats,
          homeTeamId: fixture.homeTeamId,
          awayTeamId: fixture.awayTeamId,
        };
      }),
    );

    participantsUpdatedStats.forEach(async (participantStats) => {
      const { home, away, homeTeamId, awayTeamId } = participantStats;

      await prisma.stats.update({
        where: { tableId, participantId: homeTeamId },
        data: { stats: home },
      });

      await prisma.stats.update({
        where: { tableId, participantId: awayTeamId },
        data: { stats: away },
      });
    });

    await Promise.all(fixturesUpdates);

    await revalidateFixturesByTableId({ tableId });
    await revalidateStatsByTableId({ tableId });
    return "success";
  } catch (error) {
    console.error("Error on fixtures update", error);
    return "error";
  }
}
