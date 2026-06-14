import { NextResponse } from "next/server";

import { SERVICE_NAME } from "@/lib/constants";

// Basic liveness probe. Keep it fast and do NOT touch the database here.
// Add a separate /api/ready route if you need a DB readiness check.
export function GET() {
  return NextResponse.json({
    ok: true,
    service: SERVICE_NAME,
    timestamp: new Date().toISOString(),
  });
}
