"use server";

import { prisma } from "@/utils/db";

export async function addUsername(
  _currentState: string | null,
  formData: FormData,
) {
  const username = formData.get("username") as string;

  if (username) {
    return "";
  }

  try {
    const match = await prisma.user.findUnique({
      where: {
        username,
      },
    });

    if (match) {
      return "errorMessages.usernameTaken";
    }
  } catch (error) {
    console.error("Error on finding user", error);
    return "errorMessages.somethingWentWrong";
  }

  try {
    await prisma.user.update({
      where: {
        username,
      },
      data: { username },
    });
    return "success";
  } catch (error) {
    console.error("Error on updating user", error);
    return "errorMessages.somethingWentWrong";
  }
}
