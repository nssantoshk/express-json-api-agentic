import { promises as fs } from "node:fs";
import path from "node:path";

export interface Person {
  id: number;
  name: string;
  age: number;
  city: string;
}

export interface NewPersonInput {
  name: string;
  age: number;
  city: string;
}

interface DbData {
  people?: Person[];
}

function getDbPath(): string {
  return path.join(process.cwd(), "db.json");
}

async function readDbData(): Promise<DbData | Person[]> {
  const dbPath = getDbPath();

  try {
    const rawData = await fs.readFile(dbPath, "utf-8");
    return JSON.parse(rawData) as DbData | Person[];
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

function extractPeople(parsedData: DbData | Person[]): Person[] {
  if (Array.isArray(parsedData)) {
    return parsedData;
  }

  if (!parsedData.people || !Array.isArray(parsedData.people)) {
    throw new Error("Invalid db.json format. Expected a 'people' array.");
  }

  return parsedData.people;
}

export async function getAllPeople(): Promise<Person[]> {
  const parsedData = await readDbData();

  return extractPeople(parsedData);
}

export async function createPerson(newPersonInput: NewPersonInput): Promise<Person> {
  const parsedData = await readDbData();
  const people = extractPeople(parsedData);

  const nextId = people.reduce((maxId, person) => Math.max(maxId, person.id), 0) + 1;

  const createdPerson: Person = {
    id: nextId,
    name: newPersonInput.name,
    age: newPersonInput.age,
    city: newPersonInput.city
  };

  const updatedPeople = [...people, createdPerson];
  const dbPath = getDbPath();

  try {
    await fs.writeFile(dbPath, JSON.stringify({ people: updatedPeople }, null, 2), "utf-8");
    return createdPerson;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }

    throw new Error("Failed to write people data to db.json.");
  }
}
