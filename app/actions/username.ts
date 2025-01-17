"use server";

import { prisma } from "@/utils/db";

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
]; // Prevent user from using one of apps routes as a username

export async function addUsername(
  _currentState: string | null,
  formData: FormData,
) {
  const username = formData.get("username") as string;

  if (!username) {
    return "";
  }

  const usernameRegex = /^[a-z0-9._-]+$/;
  if (!usernameRegex.test(username)) {
    console.log("invalid");
    return "errorMessages.invalidUsername";
  }

  try {
    const match = await prisma.user.findUnique({
      where: {
        username,
      },
    });

    if (match || forbiddenUsernames.includes(username)) {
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
