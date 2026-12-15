import { describe, expect, it } from "vitest";
import { getGroupRootId } from "@/features/tables/domain/groupRoot";

describe("getGroupRootId", () => {
  it("returns groupedWith when set", () => {
    expect(getGroupRootId({ id: "child", groupedWith: "parent" })).toBe(
      "parent",
    );
  });

  it("returns the table id when it is the root", () => {
    expect(getGroupRootId({ id: "root", groupedWith: null })).toBe("root");
    expect(getGroupRootId({ id: "root", groupedWith: "" })).toBe("root");
  });
});
