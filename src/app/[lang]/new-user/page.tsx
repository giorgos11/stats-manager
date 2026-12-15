import { NewUserSetup } from "@/app/[lang]/new-user/NewUserSetup.component.client";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";

const NewUser = () => {
  return (
    <SuspenseWithLoader>
      <NewUserSetup />
    </SuspenseWithLoader>
  );
};

export default NewUser;
