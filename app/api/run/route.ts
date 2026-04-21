import { NextResponse } from "next/server";
import { start } from "workflow/api";

import { runExampleWorkflow } from "@/workflows/example";

export async function POST() {
  await start(runExampleWorkflow, []);

  return NextResponse.json({ ok: true });
}
