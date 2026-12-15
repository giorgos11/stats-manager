import { describe, expect, it } from "vitest";
import { getColumnValue } from "@/features/standings/domain/getColumnValue";

describe("getColumnValue", () => {
  it("returns 0 when participantStats is undefined", () => {
    expect(getColumnValue({ participantStats: undefined, column: "pts" })).toBe(
      0,
    );
  });

  it("returns 0 when the column is missing", () => {
    expect(
      getColumnValue({
        participantStats: [{ name: "gp", value: 3 }],
        column: "pts",
      }),
    ).toBe(0);
  });

  it("returns the numeric value for a matching column", () => {
    expect(
      getColumnValue({
        participantStats: [
          { name: "gp", value: 3 },
          { name: "pts", value: 7 },
        ],
        column: "pts",
      }),
    ).toBe(7);
  });
});
