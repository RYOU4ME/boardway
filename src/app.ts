import express, { NextFunction, Request, Response } from "express";
//*app instance
const app = express();

//* using middleware
//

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

//*error route

//*error handler

export default app;
