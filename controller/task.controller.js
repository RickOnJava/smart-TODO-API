import Task from "../models/Task.js";
import ActivityLog from "../models/ActivityLog.js";

//! Create a task
export async function createTask(req, res) {
  const task = await Task.create({
    title: req.body.title,
    user: req.user.id,
  });

  // Activity log
  await ActivityLog.create({
    user: req.user.id,
    task: task._id,
    taskTitle: task.title,
    action: "CREATED",
  });

  res.status(201).json(task);
}

//! Get all tasks with filters + pagination
export async function getTasks(req, res) {
  const { page = 1, limit = 5, completed, search } = req.query;

  const filter = { user: req.user.id };

  // Filter by completion status
  if (completed !== undefined) {
    filter.completed = completed === "true";
  }

  // Search by title (case-insensitive)
  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  const skip = (page - 1) * limit;

  const [tasks, totalTasks] = await Promise.all([
    Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Task.countDocuments(filter),
  ]);

  res.json({
    totalTasks,
    currentPage: Number(page),
    totalPages: Math.ceil(totalTasks / limit),
    tasks,
  });
}

//! Update an existing task
export async function updateTask(req, res) {
  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!task) {
    return res.status(404).json({
      message: "Task not found or you are not authorized",
    });
  }

  task.title = req.body.title ?? task.title;
  task.completed = req.body.completed ?? task.completed;

  await task.save();

  await ActivityLog.create({
    user: req.user.id,
    task: task._id,
    taskTitle: task.title,
    action: "UPDATED",
  });

  res.json(task);
}

//! delete a task
export async function deleteTask(req, res) {
  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!task) {
    return res.status(404).json({
      message: "Task not found or you are not authorized",
    });
  }

  // Store title BEFORE deletion
  const taskTitle = task.title;

  await ActivityLog.create({
    user: req.user.id,
    task: task._id,
    taskTitle: taskTitle,
    action: "DELETED",
  });

  await task.deleteOne();

  res.json({ message: "Task deleted successfully" });
}
