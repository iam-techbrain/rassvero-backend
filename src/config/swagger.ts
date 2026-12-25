import swaggerJsdoc from "swagger-jsdoc";
import { env } from "./env.js";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Rassvero E-Commerce REST API",
      version: "1.0.0",
      description:
        "Production-grade E-commerce REST API built with Express, TypeScript, Prisma (PostgreSQL), Redis, BullMQ, Cloudflare R2, and Razorpay.",
    },
    servers: [
      {
        url: `${env.APP_URL}/api/v1`,
        description: "Primary API v1 Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "accessToken",
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
