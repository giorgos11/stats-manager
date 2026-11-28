import { logger } from "@/utils/logger";

export const ActionErrorCode = {
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  NOT_FOUND: "NOT_FOUND",
  VALIDATION: "VALIDATION",
  CONFLICT: "CONFLICT",
  UNEXPECTED: "UNEXPECTED",
} as const;

export type TActionErrorCode =
  (typeof ActionErrorCode)[keyof typeof ActionErrorCode];

type TActionErrorInput = {
  action: string;
  code: TActionErrorCode;
  message?: string;
  cause?: unknown;
  context?: Record<string, unknown>;
};

export class ActionError extends Error {
  readonly code: TActionErrorCode;
  readonly errorId: string;
  readonly action: string;
  readonly context?: Record<string, unknown>;

  constructor({
    action,
    code,
    message,
    cause,
    context,
    errorId,
  }: TActionErrorInput & { errorId: string }) {
    super(message ?? code);
    this.name = "ActionError";
    this.code = code;
    this.errorId = errorId;
    this.action = action;
    this.context = context;
    if (cause instanceof Error) {
      this.cause = cause;
    }
  }
}

export const createErrorId = () => crypto.randomUUID().slice(0, 8);

const serializeCause = (cause: unknown) => {
  if (cause instanceof Error) {
    return { name: cause.name, message: cause.message };
  }
  if (cause == null) return undefined;
  return { message: String(cause) };
};

export const logActionError = ({
  action,
  code,
  message,
  cause,
  context,
  errorId = createErrorId(),
}: TActionErrorInput & { errorId?: string }) => {
  logger.error({
    action,
    code,
    errorId,
    message: message ?? code,
    cause: serializeCause(cause),
    ...context,
  });
  return errorId;
};

export const raiseActionError = (input: TActionErrorInput): never => {
  const errorId = createErrorId();
  logActionError({ ...input, errorId });
  throw new ActionError({ ...input, errorId });
};

/** Client-facing failure token: `error:<id>` (UI can show the reference). */
export const actionFailure = (input: TActionErrorInput): `error:${string}` => {
  const errorId = logActionError(input);
  return `error:${errorId}`;
};

export const toActionFailure = (
  action: string,
  cause: unknown,
  context?: Record<string, unknown>,
): `error:${string}` => {
  if (cause instanceof ActionError) {
    return `error:${cause.errorId}`;
  }

  return actionFailure({
    action,
    code: ActionErrorCode.UNEXPECTED,
    cause,
    context,
  });
};

export const isActionFailureMessage = (message: string | null) =>
  message === "error" || !!message?.startsWith("error:");

export const getActionErrorId = (message: string | null) => {
  if (!message?.startsWith("error:")) return undefined;
  return message.slice("error:".length) || undefined;
};
