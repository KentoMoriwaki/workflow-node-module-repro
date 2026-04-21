import { readFile } from "node:fs/promises";
import path from "node:path";

export const isSupportedValue = (value: string) => value === "ok";

export async function readFixtureFile() {
  return readFile(path.join(process.cwd(), "fixture.txt"), "utf8");
}
