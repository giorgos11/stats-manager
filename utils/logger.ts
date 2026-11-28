type TLogLevel = "info" | "warn" | "error";

type TLogFields = Record<string, unknown>;

const write = (level: TLogLevel, fields: TLogFields) => {
  const entry = {
    level,
    time: new Date().toISOString(),
    ...fields,
  };

  const line = JSON.stringify(entry);

  if (level === "error") {
    console.error(line);
    return;
  }

  if (level === "warn") {
    console.warn(line);
    return;
  }

  // info is intentional for structured host logs (Vercel); eslint only allows warn/error globally
  // eslint-disable-next-line no-console -- logger sink
  console.log(line);
};

export const logger = {
  info: (fields: TLogFields) => write("info", fields),
  warn: (fields: TLogFields) => write("warn", fields),
  error: (fields: TLogFields) => write("error", fields),
};
