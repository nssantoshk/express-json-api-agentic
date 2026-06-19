import { Request, Response } from "express";
import { createPerson, getAllPeople } from "../services/peopleService";

interface CreatePersonRequestBody {
  name?: unknown;
  age?: unknown;
  city?: unknown;
}

export async function getPeopleController(_req: Request, res: Response): Promise<void> {
  try {
    const people = await getAllPeople();
    res.status(200).json(people);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unable to fetch people records.";

    res.status(500).json({ message });
  }
}

export async function createPeopleController(
  req: Request<unknown, unknown, CreatePersonRequestBody>,
  res: Response
): Promise<void> {
  try {
    const { name, age, city } = req.body;

    if (
      typeof name !== "string" ||
      name.trim().length === 0 ||
      typeof age !== "number" ||
      age <= 0 ||
      typeof city !== "string" ||
      city.trim().length === 0
    ) {
      res.status(400).json({ message: "Invalid input" });
      return;
    }

    const createdPerson = await createPerson({
      name: name.trim(),
      age,
      city: city.trim()
    });

    res.status(201).json(createdPerson);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unable to create person record.";

    res.status(500).json({ message });
  }
}
