import { Redis } from "ioredis";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

export const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: null,
  enableReadyCheck: true,
  lazyConnect: true,
  retryStrategy(times: number): number | null {
    if (times > 5) {
      logger.warn("Redis max retries reached; continuing without active reconnect");
      return null;
    }
    return Math.min(times * 250, 2000);
  },
});

redis.on("connect", () => {
  logger.info("Redis client connected");
});

redis.on("error", (err: Error) => {
  logger.error({ err: err.message }, "Redis connection error");
});
