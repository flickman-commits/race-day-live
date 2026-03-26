import { promises as fs } from "fs";
import path from "path";
import { RaceData } from "./types";

export async function getRaceData(slug: string): Promise<RaceData | null> {
  try {
    const filePath = path.join(process.cwd(), "data", `${slug}.json`);
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as RaceData;
  } catch {
    return null;
  }
}

export async function getAllRaceSlugs(): Promise<string[]> {
  const dataDir = path.join(process.cwd(), "data");
  const files = await fs.readdir(dataDir);
  return files
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .map((f) => f.replace(".json", ""));
}
