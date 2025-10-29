const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    }
},
{
    collection: 'todos'
});

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;
