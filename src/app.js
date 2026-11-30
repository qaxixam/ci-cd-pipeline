const express = require('express');
const app = express();

app.use(express.json());

const tasks = [
  { id: 1, title: 'Learn CI/CD with GitHub Actions', done: true },
  { id: 2, title: 'Deploy Node.js on AWS EC2', done: false }
];

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const newTask = { id: tasks.length + 1, title, done: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

module.exports = app;