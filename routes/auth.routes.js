import express from "express";
import { register, login } from "../controller/auth.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication APIs
 */

router.post(
  "/register",
  /**
   * @swagger
   * /api/auth/register:
   *   post:
   *     summary: Register a new user
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [name, email, password]
   *             properties:
   *               name:
   *                 type: string
   *                 example: John Doe
   *               email:
   *                 type: string
   *                 example: john@gmail.com
   *               password:
   *                 type: string
   *                 example: 123456
   *     responses:
   *       201:
   *         description: User registered successfully
   *       400:
   *         description: Missing or invalid fields
   *       409:
   *         description: Duplicate User Creation with same Email
   */
  register
);

router.post(
  "/login",
  /**
   * @swagger
   * /api/auth/login:
   *   post:
   *     summary: Login user and get JWT token
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [email, password]
   *             properties:
   *               email:
   *                 type: string
   *                 example: john@gmail.com
   *               password:
   *                 type: string
   *                 example: 123456
   *     responses:
   *       200:
   *         description: Login successful
   *       400:
   *         description: Invalid credentials
   */
  login
);

export default router;
