import { Response } from "express";
import { ApiErrorDetail, ApiResponsePayload, PaginationMeta } from "../types/api.types.js";

export class ApiResponse {
  static send<T>(
    res: Response,
    statusCode: number,
    message: string,
    data: T | null = null,
    meta: PaginationMeta | Record<string, unknown> | null = null,
    errors: ApiErrorDetail[] | null = null
  ): Response<ApiResponsePayload<T>> {
    const payload: ApiResponsePayload<T> = {
      success: statusCode >= 200 && statusCode < 300,
      message,
      data,
      meta,
      errors,
    };

    return res.status(statusCode).json(payload);
  }

  static ok<T>(
    res: Response,
    message: string,
    data: T,
    meta: PaginationMeta | Record<string, unknown> | null = null
  ): Response<ApiResponsePayload<T>> {
    return ApiResponse.send(res, 200, message, data, meta, null);
  }

  static created<T>(
    res: Response,
    message: string,
    data: T
  ): Response<ApiResponsePayload<T>> {
    return ApiResponse.send(res, 201, message, data, null, null);
  }

  static error(
    res: Response,
    statusCode: number,
    message: string,
    errors: ApiErrorDetail[] | null = null
  ): Response<ApiResponsePayload<null>> {
    return ApiResponse.send(res, statusCode, message, null, null, errors);
  }
}
