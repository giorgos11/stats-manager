"use server";

import { getUserByClerkID, revalidateUserById } from "@/utils/auth";
import { prisma } from "@/utils/db";
import { revalidateProfileTables } from "@/utils/tables";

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
  const user = await getUserByClerkID();

  if (!username || !user) {
    return "";
  }

  if (username) {
    // TODO: delete this test code
    revalidateProfileTables({ profileUrl: user.url });
    return "";
  }

  const usernameRegex = /^[a-z0-9._-]+$/;
  if (!usernameRegex.test(username)) {
    return "errorMessages.invalidUsername";
  }

  try {
    const match = await prisma.user.findFirst({
      where: {
        username,
      },
    });

    if (match || forbiddenUsernames.includes(username)) {
      return "errorMessages.unavailableUsername";
    }
  } catch (error) {
    console.error("Error on finding user", error);
    return "errorMessages.somethingWentWrong";
  }

  try {
    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: { username },
    });
    revalidateUserById();

    return "success";
  } catch (error) {
    console.error("Error on updating user", error);
    return "errorMessages.somethingWentWrong";
  }
}
