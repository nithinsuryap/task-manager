const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];
let id = 1;

// GET all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// ADD task
app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }

    const newTask = {
        id: id++,
        title: title,
        completed: false,
        createdAt: new Date()
    };

    tasks.push(newTask);
    res.json(newTask);
});

// UPDATE task (toggle complete)
app.patch('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);

    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }

    task.completed = !task.completed;
    res.json(task);
});

// DELETE task
app.delete('/tasks/:id', (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.json({ message: "Task deleted" });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});