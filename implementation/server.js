// task 34 - todo list api using express js
// this is the actual implementation of the apis i planned earlier

const express = require('express');
const app = express();

const PORT = 3000;

// this lets express read json from the request body
app.use(express.json());

// storing tasks in memory for now (no database, just an array)
// each task will look like { id: 123, title: "buy milk", completed: false }
let tasks = [];

// -------------------------------
// 1. ADD TASK
// -------------------------------
app.post('/tasks', (req, res) => {
  const title = req.body.title;

  // basic check, agar title nahi hai to error bhejo
  if (!title) {
    return res.status(400).json({ message: 'title is required' });
  }

  const newTask = {
    id: Date.now(), // using current time as a simple unique id
    title: title,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask); // 201 means created
});

// -------------------------------
// 2. GET ALL TASKS
// -------------------------------
app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

// -------------------------------
// 3. GET SINGLE TASK
// -------------------------------
app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: 'task not found' });
  }

  res.status(200).json(task);
});

// -------------------------------
// 4. UPDATE TASK
// -------------------------------
app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: 'task not found' });
  }

  // update fields only if they are given
  if (req.body.title !== undefined) {
    task.title = req.body.title;
  }
  if (req.body.completed !== undefined) {
    task.completed = req.body.completed;
  }

  res.status(200).json(task);
});

// -------------------------------
// 5. DELETE TASK
// -------------------------------
app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'task not found' });
  }

  tasks.splice(taskIndex, 1);

  res.status(200).json({ message: 'task deleted' });
});

// -------------------------------
// 6. TOGGLE COMPLETE (extra route)
// -------------------------------
app.patch('/tasks/:id/complete', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: 'task not found' });
  }

  task.completed = req.body.completed;

  res.status(200).json(task);
});

// simple home route just to check server is alive
app.get('/', (req, res) => {
  res.send('todo list api is running. use /tasks route');
});

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});
