const Task = require('../models/Task');

// ✅ CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // 🔍 validation
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      user: req.user.id
    });

    console.log("USER ID:", req.user);

    res.status(201).json(task);

  } catch (error) {
    console.log("CREATE ERROR:", error.message); // 🔥 debug
    res.status(500).json({ error: error.message });
  }
};

// ✅ GET ALL TASKS (USER-SPECIFIC)
exports.getTasks = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, completed } = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id }, // 🔥 security
      { title, description, status, priority, dueDate, completed },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized' });
    }

    res.json(task);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id // 🔥 security
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized' });
    }

    res.json({ message: 'Task deleted successfully' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};