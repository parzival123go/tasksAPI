const express = require('express');
const tasksRouter = require('./routes/tasks');
const errorHandler = require('./middlewares/error');

const app = express();
const port = 8000;

app.use(express.json());
app.use('/tasks', tasksRouter);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});