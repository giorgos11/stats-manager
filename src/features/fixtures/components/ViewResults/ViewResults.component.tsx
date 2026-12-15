import { FixtureRow } from "@/features/fixtures/components/FixtureRow/FixtureRow.component";
import { Fixtures, Participant } from "@prisma/client";
import { Fragment } from "react";

interface IViewResults {
  participants: Participant[];
  fixtures: Fixtures[];
}

export const ViewResults = ({ participants, fixtures }: IViewResults) => {
  return (
    <>
      {fixtures.map((fixture) => (
        <Fragment key={fixture.id}>
          <FixtureRow fixture={fixture} participants={participants} />
        </Fragment>
      ))}
    </>
  );
};
