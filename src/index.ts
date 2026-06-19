import express, { Request, Response } from "express";
import peopleRouter from "./routes/peopleRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "Express TypeScript API is running"
  });
});

app.use("/people", peopleRouter);

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    error: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
