import { Router } from "express";
import { getPeopleController } from "../controllers/peopleController";

const peopleRouter = Router();

peopleRouter.get("/", getPeopleController);

export default peopleRouter;
