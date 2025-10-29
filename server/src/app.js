const express = require('express');
require('dotenv').config();
const mongoose = require('mongoose');
const {connectToDatabase} = require('./config/database');
const cors = require('cors');
const Todo = require('./model/todos');

const app = express();
app.use(cors());


const PORT = process.env.PORT || 5000;

app.use(express.json());


app.post('/api/addtodo', async (req, res) => {

    const todo = req.body;
    // Here you would typically save the todo to the database
    try {
        const newTodo = await Todo.create(todo);
        res.status(201).send({ message: 'Todo added successfully', todo: newTodo });
        
    } catch (error) {
        console.error('Error adding todo:', error);
        res.status(500).send({ message: 'Error adding todo', error });
    }
    
});



app.get('/api/gettodos', async (req, res) => {
    try {
        const todos = await Todo.find({});
        res.status(200).send(todos);
    } catch (error) {
        console.error('Error fetching todos:', error);
        res.status(500).send({ message: 'Error fetching todos', error });
    }
});



app.delete('/api/deletetodo/:id', async (req, res) => {
    const todoId = req.params.id;

    try {
        await Todo.findByIdAndDelete(todoId);
        res.status(200).send({ message: 'Todo deleted successfully' });
    } catch (error) {
        console.error('Error deleting todo:', error);
        res.status(500).send({ message: 'Error deleting todo', error });
    }
});


app.put('/api/edittodo/:id', async (req, res) => {
    const todoId = req.params.id;
    const updatedData = req.body;

    try {
        const updatedTodo = await Todo.findByIdAndUpdate(todoId, updatedData, { new: true });
        res.status(200).send({ message: 'Todo updated successfully', todo: updatedTodo });
    } catch (error) {
        console.error('Error updating todo:', error);
        res.status(500).send({ message: 'Error updating todo', error });
    }
});

connectToDatabase().then(() => {
    console.log('Connected to the database');
    app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

}).catch((err) => {
    console.error('Database connection error:', err);
}
);



