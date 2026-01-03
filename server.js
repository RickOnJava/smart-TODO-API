import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";

import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";
import activityRoutes from "./routes/activity.routes.js";

dotenv.config({});

const app = express();

const port = process.env.PORT || 3000;

//! Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/activity", activityRoutes);


app.listen(port, () => {
  connectDB();
  console.log(`Server is running on port ${port}`);
});
