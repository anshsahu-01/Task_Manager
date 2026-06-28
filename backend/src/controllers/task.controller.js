import Task from '../models/task.model.js';
import { AppError } from '../middleware/error.middleware.js';

const parseTaskPayload = (body) => {
  const payload = {};

  if ('title' in body) {
    payload.title = String(body.title || '').trim();
  }

  if ('description' in body) {
    payload.description = String(body.description || '').trim();
  }

  if ('status' in body) {
    payload.status = body.status;
  }

  if ('dueDate' in body) {
    payload.dueDate = body.dueDate ? new Date(body.dueDate) : null;
  }

  return payload;
};

export const getTasks = async (_req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      throw new AppError('Task not found', 404);
    }

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const payload = parseTaskPayload(req.body);

    if (!payload.title) {
      throw new AppError('Title is required', 400);
    }

    const task = await Task.create(payload);

    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const payload = parseTaskPayload(req.body);

    if ('title' in payload && !payload.title) {
      throw new AppError('Title cannot be empty', 400);
    }

    const task = await Task.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
      context: 'query',
    });

    if (!task) {
      throw new AppError('Task not found', 404);
    }

    res.status(200).json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      throw new AppError('Task not found', 404);
    }

    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};
