import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { HTTP_STATUS } from "../constants/httpStatus.js";
import { JwtTokenPayload } from "../types/api.types.js";
import { ApiError } from "../utils/ApiError.js";

function extractToken(req: Request): string | null {
  const cookieToken = req.cookies?.accessToken as string | undefined;
  if (cookieToken && cookieToken.trim().length > 0) {
    return cookieToken.trim();
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }

  return null;
}

export function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const token = extractToken(req);

  if (!token) {
    next(new ApiError(HTTP_STATUS.UNAUTHORIZED, "Authentication required"));
    return;
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtTokenPayload;

    if (decoded.type !== "access") {
      next(new ApiError(HTTP_STATUS.UNAUTHORIZED, "Invalid token type"));
      return;
    }

    req.user = {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (err) {
    next(err);
  }
}
