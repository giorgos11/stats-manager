import { describe, expect, it } from "vitest";
import { collectUniqueParticipantNames } from "@/features/participants/domain/participantNames";

describe("collectUniqueParticipantNames", () => {
  it("trims, skips empties, and dedupes against existing and batch", () => {
    expect(
      collectUniqueParticipantNames({
        existingNames: ["Alpha"],
        submittedNames: ["  alpha  ", "Beta", "beta", "  ", "Gamma"],
      }),
    ).toEqual(["Beta", "Gamma"]);
  });
});
