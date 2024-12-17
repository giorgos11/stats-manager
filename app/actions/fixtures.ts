"use server";

import { getUserByClerkID } from "@/utils/auth";
import { prisma } from "@/utils/db";
import { revalidateFixturesByTableId } from "@/utils/fixtures";
import { getUserTables } from "@/utils/tables";
import { redirect } from "next/navigation";

export async function addFixture(formData: FormData) {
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
  } catch (error) {
    console.error("Error creating fixture:", error);
    throw new Error("Error creating fixture");
  }
  redirect(`${user.url}/${tableId}/results`); //TODO test this
}

export async function addResults(formData: FormData) {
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

  const updates = fixturesIds
    .map((fixtureId, index) => {
      if (homeGoals[index] === "" || awayGoals[index] === "") {
        return false;
      }
      if (isNaN(Number(homeGoals[index])) || isNaN(Number(awayGoals[index]))) {
        return false;
      }

      return prisma.fixtures.update({
        where: { id: fixtureId },
        data: { homeGoals: homeGoals[index], awayGoals: awayGoals[index] },
      });
    })
    .filter(Boolean);

  try {
    await Promise.all(updates);
    //TODO calc the ranking for this fixtures! depends on table type
    revalidateFixturesByTableId({ tableId });
  } catch (error) {
    console.error("Error on fixtures update", error);
    throw new Error("Error on fixtures update");
  }
}
