import { prisma } from "@/utils/db";
import { currentUser } from "@clerk/nextjs/server";
import { Box, CircularProgress } from "@mui/material";
import { redirect } from "next/navigation";

const createNewUser = async () => {
  const user = await currentUser();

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
  redirect("/username");
};

const NewUser = async () => {
  await createNewUser();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <CircularProgress />
    </Box>
  );
};

export default NewUser;
