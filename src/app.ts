import express, { NextFunction, Request, Response } from "express";
import { errorHandler } from "./errorhandler.middleware";
//*app instance
const app = express();

//* using middleware
//
app.use(express.json({ limit: "10mb" }));

//
app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({
    message: "server is up and runing !!",
    success: true,
    status: "success",
    data: null,
  });
});
//*using route
//

//*error route
//
app.use((req, res, next) => {
  const error: any = new Error(`Can not ${req.method} on ${req.path}`);
  error.statusCode = 404;
  error.status = "fail";
  next(error);
});

//*error handler
app.use(errorHandler);
export default app;
