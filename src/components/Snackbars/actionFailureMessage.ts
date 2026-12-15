import { getActionErrorId, isActionFailureMessage } from "@/lib/actionErrors";

export const formatActionFailureSnackbar = (
  message: string | null,
  fallback: string,
) => {
  if (!isActionFailureMessage(message)) {
    return fallback;
  }

  const errorId = getActionErrorId(message);
  if (!errorId) {
    return fallback;
  }

  return `${fallback} (ref: ${errorId})`;
};

export { isActionFailureMessage };
