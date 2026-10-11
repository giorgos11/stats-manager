import { getUserByClerkID } from "@/utils/auth";
import { ReactNode } from "react";

interface ISignInWrapper {
  children: ReactNode;
}

export const SignInWrapper = async ({ children }: ISignInWrapper) => {
  const user = await getUserByClerkID();

  if (!user) {
    return children;
  }

  return null;
};
