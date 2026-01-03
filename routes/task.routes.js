import express from "express";
import auth from "../middleware/auth.middleware.js";
import { createTask, getTasks, updateTask, deleteTask } from "../controller/task.controller.js";

const router = express.Router();

router.use(auth);

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Task management APIs
 */

router.post(
  "/",
  /**
   * @swagger
   * /api/tasks:
   *   post:
   *     summary: Create a new task
   *     tags: [Tasks]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [title]
   *             properties:
   *               title:
   *                 type: string
   *                 example: Learn Swagger
   *     responses:
   *       201:
   *         description: Task created
   */
  createTask
);

router.get(
  "/",
  /**
   * @swagger
   * /api/tasks:
   *   get:
   *     summary: Get tasks with filters & pagination
   *     tags: [Tasks]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *         example: 1
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *         example: 5
   *       - in: query
   *         name: completed
   *         schema:
   *           type: boolean
   *         example: true
   *       - in: query
   *         name: search
   *         schema:
   *           type: string
   *         example: meeting
   *     responses:
   *       200:
   *         description: Paginated task list
   */
  getTasks
);

router.put(
  "/:id",
  /**
   * @swagger
   * /api/tasks/{id}:
   *   put:
   *     summary: Update a task
   *     tags: [Tasks]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     requestBody:
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               title:
   *                 type: string
   *               completed:
   *                 type: boolean
   *     responses:
   *       200:
   *         description: Task updated
   *       404:
   *         description: Task not found or unauthorized access
   */
  updateTask
);

router.delete(
  "/:id",
  /**
   * @swagger
   * /api/tasks/{id}:
   *   delete:
   *     summary: Delete a task
   *     tags: [Tasks]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *     responses:
   *       200:
   *         description: Task deleted
   *       404:
   *         description: Task not found or unauthorized access
   */
  deleteTask
);


export default router;
