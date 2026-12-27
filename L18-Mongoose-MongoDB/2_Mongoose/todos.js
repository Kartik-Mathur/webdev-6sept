const fs = require("fs/promises");
const path = require("path");
const Todos = require("./schemas/todos.schema");

async function addTodo(newTodo) {
  try {
    let highestPriorityTodo = await Todos.findOne().sort({
      priority: -1,
    });

    let currentTodoPriority = highestPriorityTodo?.priority + 1 || 1;

    /*
    let currentTodo = new Todos({
      name: newTodo,
      priority: currentTodoPriority
    })
    currentTodo.save();

    */
    await Todos.create({
      name: newTodo,
      priority: currentTodoPriority,
    });
  } catch (error) {
    throw error;
  }
}

async function updateTodo(id, newName) {
  try {
  } catch (error) {
    throw error;
  }
}

async function deleteTodo(id) {
  try {
    await Todos.deleteOne({
      _id: id,
    });
  } catch (error) {
    throw error;
  }
}

async function increasePriority(id) {
  try {
    let allTodos = await Todos.find().sort({
      priority: 1,
    });

    let indx = allTodos.findIndex((item) => item._id == id);
    if (indx <= 0) return;
    if (indx > allTodos.length - 1) return;

    let prevTodo = allTodos[indx - 1];
    let currentTodo = allTodos[indx];
    

    let temp = prevTodo.priority;
    prevTodo.priority = currentTodo.priority;
    currentTodo.priority = temp;

    await prevTodo.save();
    await currentTodo.save();
  } catch (error) {
    throw error;
  }
}

async function decreasePriority(id) {
  try {
    let allTodos = await Todos.find().sort({
      priority: 1,
    });

    let indx = allTodos.findIndex((item) => item._id == id);
    if (indx < 0) return;
    if (indx >= allTodos.length - 1) return;

    let nextTodo = allTodos[indx + 1];
    let currentTodo = allTodos[indx];
    

    let temp = nextTodo.priority;
    nextTodo.priority = currentTodo.priority;
    currentTodo.priority = temp;

    await Promise.all([
      await nextTodo.save(),
      await currentTodo.save()
    ])
    
  } catch (error) {
    throw error;
  }
}

async function getTodos() {
  try {
    let allTodos = await Todos.find().sort({
      priority: 1,
    });
    return allTodos;
  } catch (error) {
    throw error;
  }
}

module.exports = {
  addTodo,
  deleteTodo,
  updateTodo,
  increasePriority,
  decreasePriority,
  getTodos,
};
