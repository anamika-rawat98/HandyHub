import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.js";
import { ZodError } from "zod";
export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log(error);
  if (res.headersSent) {
    return next(error); //Specifically look for next error handling middleware, if not like in this case
    //will be directed to in-built express error handling mechanism which will close the connection.
  }

  //Handling the manual error ourselves throughout the app
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  //Handling Zod Error because these are more specific errors
  if (error instanceof ZodError) {
    const message = error.issues.map((item) => item.message).join(", ");
    return res.status(400).json({
      success: false,
      message: message || "Invalid Input",
    });
  }

  //Generic 500 error message
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
