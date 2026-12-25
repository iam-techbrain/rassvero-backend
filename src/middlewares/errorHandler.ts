import { Prisma } from "@prisma/client";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { MulterError } from "multer";
import { ZodError } from "zod";
import { env } from "../config/env.js";
import { HTTP_STATUS } from "../constants/httpStatus.js";
import { ApiErrorDetail } from "../types/api.types.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { logger } from "../utils/logger.js";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): Response {
  let statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR;
  let message = "Internal server error";
  let errors: ApiErrorDetail[] | null = null;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors.length > 0 ? err.errors : null;
  } else if (err instanceof ZodError) {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    message = "Validation failed";
    errors = err.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
      code: issue.code,
    }));
  } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = HTTP_STATUS.CONFLICT;
      message = "Resource already exists";
      errors = [{ code: err.code, message: "Unique constraint violation" }];
    } else if (err.code === "P2025") {
      statusCode = HTTP_STATUS.NOT_FOUND;
      message = "Requested resource not found";
      errors = [{ code: err.code, message: "Record not found" }];
    } else if (err.code === "P2003") {
      statusCode = HTTP_STATUS.BAD_REQUEST;
      message = "Invalid resource reference";
      errors = [{ code: err.code, message: "Foreign key constraint failed" }];
    }
  } else if (
    err instanceof jwt.JsonWebTokenError ||
    err instanceof jwt.TokenExpiredError
  ) {
    statusCode = HTTP_STATUS.UNAUTHORIZED;
    message =
      err instanceof jwt.TokenExpiredError
        ? "Token has expired"
        : "Invalid authentication token";
    errors = [{ code: "INVALID_TOKEN", message }];
  } else if (err instanceof MulterError) {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    message = err.message;
    errors = [{ code: err.code, message: err.message }];
  } else if (err instanceof Error) {
    message =
      env.NODE_ENV === "production" ? "Internal server error" : err.message;
  }

  logger.error(
    {
      err,
      statusCode,
      method: req.method,
      url: req.originalUrl,
    },
    message
  );

  return ApiResponse.error(res, statusCode, message, errors);
}
