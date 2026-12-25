import { UserRole } from "../constants/roles.js";

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
  code?: string;
}

export interface ApiResponsePayload<T = unknown> {
  success: boolean;
  message: string;
  data: T | null;
  meta: PaginationMeta | Record<string, unknown> | null;
  errors: ApiErrorDetail[] | null;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: UserRole;
}

export interface JwtTokenPayload {
  sub: string;
  email: string;
  role: UserRole;
  type: "access" | "refresh";
  jti?: string;
}
