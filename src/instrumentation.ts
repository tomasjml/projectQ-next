import { registerOTel } from "@vercel/otel";

import { SERVICE_NAME } from "@/lib/constants";

export function register() {
  registerOTel({
    serviceName: SERVICE_NAME,
  });
}
