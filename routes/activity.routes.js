import express from "express";
import ActivityLog from "../models/ActivityLog.js";
import auth from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(auth);

/**
 * @swagger
 * tags:
 *   name: Activity
 *   description: Activity log APIs
 */

router.get(
  "/",
  /**
   * @swagger
   * /api/activity:
   *   get:
   *     summary: Get user activity logs
   *     tags: [Activity]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: List of activity logs
   */
  async (req, res) => {
    const logs = await ActivityLog.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(logs);
  }
);



export default router;
