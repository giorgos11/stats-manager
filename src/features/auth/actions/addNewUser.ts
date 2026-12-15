"use server";

import { ActionErrorCode } from "@/lib/actionErrors";
import { revalidateUserById } from "@/services/auth";
import { prisma } from "@/services/db";
import { logger } from "@/lib/logger";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const createNewUser = async () => {
  const user = await currentUser();

  if (!user?.id) {
    logger.warn({
      action: "createNewUser",
      code: ActionErrorCode.UNAUTHORIZED,
      message: "No Clerk session",
    });
    redirect("/sign-in");
  }

  const match = await prisma.user.findUnique({
    where: {
      clerkId: user.id,
    },
  });

  if (!match) {
    await prisma.user.create({
      data: {
        clerkId: user.id,
        email: user.emailAddresses[0]?.emailAddress ?? "",
        firstName: user.firstName,
        lastName: user.lastName,
      },
    });
    logger.info({
      action: "createNewUser",
      message: "User created",
      clerkId: user.id,
    });
  }

  await revalidateUserById();

  redirect("/");
};
