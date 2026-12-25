import rateLimit from "express-rate-limit";
import { RedisStore, type RedisReply } from "rate-limit-redis";
import { env } from "../config/env.js";
import { redis } from "../config/redis.js";
import { HTTP_STATUS } from "../constants/httpStatus.js";
import { ApiResponse } from "../utils/ApiResponse.js";

function createRedisStore(prefix: string): RedisStore {
  return new RedisStore({
    prefix,
    sendCommand: (...args: string[]): Promise<RedisReply> =>
      redis.call(args[0], ...args.slice(1)) as Promise<RedisReply>,
  });
}

export const globalRateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.RATE_LIMIT_MAX,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  store: createRedisStore("rl:global:"),
  handler: (_req, res) => {
    ApiResponse.error(
      res,
      HTTP_STATUS.TOO_MANY_REQUESTS,
      "Too many requests. Please try again later.",
      [{ code: "RATE_LIMIT_EXCEEDED", message: "Global rate limit exceeded" }]
    );
  },
});

export const authRateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.AUTH_RATE_LIMIT_MAX,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  store: createRedisStore("rl:auth:"),
  handler: (_req, res) => {
    ApiResponse.error(
      res,
      HTTP_STATUS.TOO_MANY_REQUESTS,
      "Too many authentication attempts. Please try again later.",
      [{ code: "AUTH_RATE_LIMIT_EXCEEDED", message: "Auth rate limit exceeded" }]
    );
  },
});
