import { NewUserSetup } from "@/features/auth/components/NewUserSetup.component.client";
import { SuspenseWithLoader } from "@/components/SuspenseWithLoader/SuspenseWithLoader.component";

const NewUser = () => {
  return (
    <SuspenseWithLoader>
      <NewUserSetup />
    </SuspenseWithLoader>
  );
};

export default NewUser;
