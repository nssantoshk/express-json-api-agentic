import { Router } from "express";
import { createPeopleController, getPeopleController } from "../controllers/peopleController";

const peopleRouter = Router();

peopleRouter.get("/", getPeopleController);
peopleRouter.post("/", createPeopleController);

export default peopleRouter;
