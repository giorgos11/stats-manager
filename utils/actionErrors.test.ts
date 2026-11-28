import { describe, expect, it } from "vitest";
import { getActionErrorId, isActionFailureMessage } from "@/utils/actionErrors";

describe("action failure messages", () => {
  it("detects legacy and ref-prefixed failures", () => {
    expect(isActionFailureMessage("error")).toBe(true);
    expect(isActionFailureMessage("error:ab12cd34")).toBe(true);
    expect(isActionFailureMessage("success")).toBe(false);
    expect(isActionFailureMessage(null)).toBe(false);
  });

  it("extracts the error id when present", () => {
    expect(getActionErrorId("error:ab12cd34")).toBe("ab12cd34");
    expect(getActionErrorId("error")).toBeUndefined();
    expect(getActionErrorId("success")).toBeUndefined();
  });
});
