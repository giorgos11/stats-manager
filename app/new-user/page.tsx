import { prisma } from "@/utils/db";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const createNewUser = async () => {
  const user = await currentUser();
  console.log(user);

  const match = await prisma.user.findUnique({
    where: {
      clerkId: user?.id ?? "",
    },
  });

  if (!match) {
    await prisma.user.create({
      data: {
        clerkId: user?.id ?? "",
        email: user?.emailAddresses[0].emailAddress ?? "",
        firstName: user?.firstName,
        lastName: user?.lastName,
      },
    });
  }

  redirect("/");
};

const NewUser = async () => {
  await createNewUser();
  return <div>...loading</div>;
};

export default NewUser;
