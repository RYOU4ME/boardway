import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";
//*register
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { full_name, email, psw, phone } = req.body;
    if (!full_name) {
      const error: any = new Error("full_name is required");
      error.statusCode = 400;
      error.status = "fail";
      throw error;
    }
    if (!email) {
      const error: any = new Error("email is required");
      error.statusCode = 400;
      error.status = "fail";
      throw error;
    }
    if (!psw) {
      const error: any = new Error("psw is required");
      error.statusCode = 400;
      error.status = "fail";
      throw error;
    }

    const user = await User.create({ full_name, email, password: psw, phone });
    //*send success response
    res.status(201).json({
      message: "Account created",
      success: true,
      status: "success",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
//*login

//*get progile

//*change pasword

//*change email

//*forget password
