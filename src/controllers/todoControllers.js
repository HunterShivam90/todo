const Todo = require('../models/todomodel');

async function createTodo(req, res) {
  try {
    const todo = await Todo.create({
      user: req.user._id,
      title: req.body.title,
    });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
}

async function getTodos(req, res) {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (err) {
    next(err);
  }
}

async function toggleTodo(req, res) {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { completed: req.body.completed },
      { new: true }
    );
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(todo);
  } catch (err) {
    next(err);
  }
}

async function deleteTodo(req, res, next) {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.status(200).json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { createTodo, getTodos, toggleTodo, deleteTodo };
