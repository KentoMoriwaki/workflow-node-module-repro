import { isSupportedValue } from "@/lib/shared";
// import { readFixtureStep } from "@/workflows/steps";

export async function runExampleWorkflow() {
  "use workflow";

  if (!isSupportedValue("ok")) {
    throw new Error("unexpected");
  }

  // return readFixtureStep();
}
