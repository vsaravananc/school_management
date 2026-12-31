import Express, { type Request, type Response } from "express";
import adminRouter from "./routes/admin/index.ts";
import studentRouter from "./routes/student/index.ts";
import { errorMiddlewar } from "./middlewars/error.middlewar.ts";

const app = Express();

app.use(Express.json());

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "hey im working good",
  });
});

app.use(adminRouter);
app.use(studentRouter);

// global error handler
app.use(errorMiddlewar);

export default app;
