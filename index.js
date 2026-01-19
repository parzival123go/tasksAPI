const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = 8000;

app.use(express.json());


let tasks = [
    { id: uuidv4(), title: 'Task One', completed: false },
    { id: uuidv4(), title: 'Task Two', completed: false }
]

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


// create a task

app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if(!title) {
        return res.status(400).json({ error: 'Title is required' });
    }


    const newTask = {
        id: uuidv4(),
        title,
        completed: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

//get all tasks

app.get('/tasks', (req,res) => {

    return res.json(tasks);
})

//get a single task by id

app.get('/tasks/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(task => task.id === id);

    if(!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    return res.json(task);
})


//update a task by id

app.patch('/tasks/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const { title, completed } = req.body;

    let task = tasks.find(task => task.id === id);

    if(!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    if(title) {
        task.title = title;
    }

    if(completed) {
        task.completed = completed;
    }   

    return res.json(task);
});

//delete a task by id

app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    tasks.splice(taskIndex, 1);

    return res.status(200).send({
        message: 'Task deleted successfully'
    });
});