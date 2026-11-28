"use server";

import { ActionErrorCode, logActionError } from "@/utils/actionErrors";
import { getUserByClerkID, revalidateUserById } from "@/utils/auth";
import { prisma } from "@/utils/db";
import { logger } from "@/utils/logger";
import { Prisma } from "@prisma/client";

const forbiddenUsernames = [
  "username",
  "create",
  "new-user",
  "sign-in",
  "sign-up",
  "contact-us",
  "about-us",
  "admin",
  "pricing",
  "cookies",
  "support",
  "career",
  "faqs",
  "terms-and-conditions",
];

export async function addUsername(
  _currentState: string | null,
  formData: FormData,
) {
  const username = formData.get("username") as string;
  const user = await getUserByClerkID();

  if (!username || !user) {
    logger.warn({
      action: "addUsername",
      code: ActionErrorCode.VALIDATION,
      message: "Missing username or user",
    });
    return "";
  }

  const usernameRegex = /^[a-z0-9._-]+$/;
  if (!usernameRegex.test(username)) {
    logActionError({
      action: "addUsername",
      code: ActionErrorCode.VALIDATION,
      message: "errorMessages.invalidUsername",
      context: { userId: user.id },
    });
    return "errorMessages.invalidUsername";
  }

  try {
    const match = await prisma.user.findFirst({
      where: {
        username,
      },
    });

    if (match || forbiddenUsernames.includes(username)) {
      logActionError({
        action: "addUsername",
        code: ActionErrorCode.CONFLICT,
        message: "errorMessages.unavailableUsername",
        context: { userId: user.id, username },
      });
      return "errorMessages.unavailableUsername";
    }
  } catch (error) {
    logActionError({
      action: "addUsername",
      code: ActionErrorCode.UNEXPECTED,
      message: "errorMessages.somethingWentWrong",
      cause: error,
      context: { userId: user.id },
    });
    return "errorMessages.somethingWentWrong";
  }

  try {
    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: { username },
    });
    await revalidateUserById();

    return "success";
  } catch (error) {
    // username already has @unique — catch races the findFirst check can miss
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      logActionError({
        action: "addUsername",
        code: ActionErrorCode.CONFLICT,
        message: "errorMessages.unavailableUsername",
        cause: error,
        context: { userId: user.id, username },
      });
      return "errorMessages.unavailableUsername";
    }
    logActionError({
      action: "addUsername",
      code: ActionErrorCode.UNEXPECTED,
      message: "errorMessages.somethingWentWrong",
      cause: error,
      context: { userId: user.id },
    });
    return "errorMessages.somethingWentWrong";
  }
}
