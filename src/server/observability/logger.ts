import "server-only";

import { SERVICE_NAME } from "@/lib/constants";

type LogLevel = "debug" | "info" | "warn" | "error";

type LogFields = Record<string, unknown>;

/**
 * Minimal structured JSON logger. Swap the sink for a provider adapter
 * (Datadog, Sentry, Logtail, …) behind this interface — never log secrets.
 */
function write(level: LogLevel, message: string, fields: LogFields = {}) {
  const entry = {
    level,
    service: SERVICE_NAME,
    time: new Date().toISOString(),
    message,
    ...fields,
  };

  const line = JSON.stringify(entry);

  if (level === "error") {
    console.error(line);
  } else if (level === "warn") {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export const logger = {
  debug: (message: string, fields?: LogFields) =>
    write("debug", message, fields),
  info: (message: string, fields?: LogFields) => write("info", message, fields),
  warn: (message: string, fields?: LogFields) => write("warn", message, fields),
  error: (message: string, fields?: LogFields) =>
    write("error", message, fields),
};
