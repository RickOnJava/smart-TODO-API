import swaggerJSDoc from "swagger-jsdoc";
import dotenv from "dotenv";

dotenv.config({});

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Smart ToDo API",
      version: "1.0.0",
      description: `
A secure REST API for task management.

Features:
- JWT Authentication
- Task CRUD with ownership validation
- Filtering & Pagination
- Activity Logs (Audit Trail)
      `,
    },
    servers: [
      {
        url: process.env.BACKEND_URL, 
        description: "API Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./routes/*.js"],
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);
