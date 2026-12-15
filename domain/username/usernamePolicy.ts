export const FORBIDDEN_USERNAMES = [
  "username",
  "create",
  "new-user",
  "sign-in",
  "sign-up",
  "contact-us",
  "about-us",
  "admin",
  "pricing",
  "cookies",
  "support",
  "career",
  "faqs",
  "terms-and-conditions",
] as const;

const USERNAME_FORMAT = /^[a-z0-9._-]+$/;

export const isValidUsernameFormat = (username: string): boolean =>
  USERNAME_FORMAT.test(username);

export const isForbiddenUsername = (username: string): boolean =>
  (FORBIDDEN_USERNAMES as readonly string[]).includes(username);
