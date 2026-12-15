import { describe, expect, it } from "vitest";
import {
  isForbiddenUsername,
  isValidUsernameFormat,
} from "@/features/auth/domain/usernamePolicy";

describe("isValidUsernameFormat", () => {
  it("accepts lowercase alphanumeric with . _ -", () => {
    expect(isValidUsernameFormat("athlopolis")).toBe(true);
    expect(isValidUsernameFormat("user.name")).toBe(true);
    expect(isValidUsernameFormat("user_name-1")).toBe(true);
  });

  it("rejects uppercase, spaces, and other symbols", () => {
    expect(isValidUsernameFormat("Athlopolis")).toBe(false);
    expect(isValidUsernameFormat("user name")).toBe(false);
    expect(isValidUsernameFormat("user@name")).toBe(false);
    expect(isValidUsernameFormat("")).toBe(false);
  });
});

describe("isForbiddenUsername", () => {
  it("flags reserved route-like slugs", () => {
    expect(isForbiddenUsername("admin")).toBe(true);
    expect(isForbiddenUsername("sign-in")).toBe(true);
  });

  it("allows ordinary usernames", () => {
    expect(isForbiddenUsername("athlopolis")).toBe(false);
  });
});
