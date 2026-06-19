import { promises as fs } from "node:fs";
import path from "node:path";

export interface Person {
  id: number;
  name: string;
  age: number;
  city: string;
}

interface DbData {
  people?: Person[];
}

export async function getAllPeople(): Promise<Person[]> {
  const dbPath = path.join(process.cwd(), "db.json");

  try {
    const rawData = await fs.readFile(dbPath, "utf-8");
    const parsedData: DbData | Person[] = JSON.parse(rawData);

    if (Array.isArray(parsedData)) {
      return parsedData;
    }

    if (!parsedData.people || !Array.isArray(parsedData.people)) {
      throw new Error("Invalid db.json format. Expected a 'people' array.");
    }

    return parsedData.people;
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      throw new Error("db.json contains invalid JSON.");
    }

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "ENOENT"
    ) {
      throw new Error("db.json file not found.");
    }

    if (error instanceof Error) {
      throw new Error(error.message);
    }

    throw new Error("Failed to read people data from db.json.");
  }
}
