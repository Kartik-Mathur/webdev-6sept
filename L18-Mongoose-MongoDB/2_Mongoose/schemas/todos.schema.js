const { default: mongoose } = require("mongoose");

const todoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  priority: {
    type: Number,
    required: true,
    default: 1,
  },
});

const todoModel = mongoose.model("Todos", todoSchema);
module.exports = todoModel;
