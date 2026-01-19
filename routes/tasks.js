const { v4: uuidv4 } = require('uuid');
const express = require('express');

const router = express.Router();


let tasks = [
    { id: uuidv4(), title: 'Task One', completed: false },
    { id: uuidv4(), title: 'Task Two', completed: false }
]

// create a task

router.post('/', (req, res) => {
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

router.get('/', (req,res) => {

    return res.json(tasks);
})

//get a single task by id

router.get('/:id', (req,res, next) => {
    const { id } = req.params;
    const task = tasks.find(task => task.id === id);

    if(!task) {
        const error = new Error('Task not found');
        error.status = 404;
        return next(error);
    }

    return res.json(task);
})


//update a task by id

router.patch('/:id', (req,res) => {
    const { id } = req.params;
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

router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    tasks = tasks.filter(t => t.id !== id);

    return res.status(200).send({
        message: 'Task deleted successfully'
    });
});

module.exports = router;