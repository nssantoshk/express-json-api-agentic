import { Request, Response } from "express";
import { getAllPeople } from "../services/peopleService";

export async function getPeopleController(_req: Request, res: Response): Promise<void> {
  try {
    const people = await getAllPeople();
    res.status(200).json(people);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unable to fetch people records.";

    res.status(500).json({ message });
  }
}
