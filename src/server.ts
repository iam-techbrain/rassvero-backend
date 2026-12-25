import { createApp } from "./app.js";
import { prisma } from "./config/db.js";
import { env } from "./config/env.js";
import { redis } from "./config/redis.js";
import { logger } from "./utils/logger.js";

async function bootstrap(): Promise<void> {
  try {
    await prisma.$connect();
    logger.info("PostgreSQL connected via Prisma");
  } catch (err) {
    logger.error({ err }, "Failed to connect to PostgreSQL");
    process.exit(1);
  }

  try {
    await redis.connect();
  } catch (err) {
    logger.warn({ err }, "Redis connection deferred; will retry in background");
  }

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info(`Server running on ${env.APP_URL} (${env.NODE_ENV})`);
    logger.info(`Swagger docs available at ${env.APP_URL}/api-docs`);
  });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info({ signal }, "Graceful shutdown initiated");
    server.close(async () => {
      await prisma.$disconnect();
      await redis.quit().catch(() => undefined);
      logger.info("Server, PostgreSQL, and Redis connections closed");
      process.exit(0);
    });
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

void bootstrap();
