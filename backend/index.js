const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
const { createTodo, updateTodo } = require('./types');
const { todo } = require('./todo.model'); // FIXED

const app = express();

app.use(express.json());
app.use(cors())
mongoose.connect("mongodb+srv://pratyush:pratyush@cluster0.mohkv99.mongodb.net/todoapps")
  .then(() => {
    console.log("MongoDB Connected!");
    app.listen(4000, () => console.log("Server running on port 4000"));
  })
  .catch(err => console.log("DB Error:", err));

app.post('/todo', async (req, res) => {
  console.log("Loaded Model:", todo); // <-- Add this
  const parsedPayload = createTodo.safeParse(req.body);
  if (!parsedPayload.success) return res.status(411).json({ msg: "invalid input" });

  const { title, description } = parsedPayload.data; //this extracted data is pure 
  const todoItem = await todo.create({ title, description });
  return res.status(201).json(todoItem);
})

app.get('/todos', async (req, res) => {
  const allTodos = await todo.find({});
  
  return res.json({
    allTodos
  });
});;
