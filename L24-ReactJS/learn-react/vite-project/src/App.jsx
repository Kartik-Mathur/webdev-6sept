import React, { useRef, useState } from "react";

const initialTodos = [
  { name: "Cricket", description: "Love Cricket" },
  { name: "Dance", description: "Love Dance" },
  { name: "Sing", description: "Love Sing" },
];

function PrintTodos({ todos }) {
  console.log("Running Print Todos");
  return (
    <ul>
      {todos.map((t, indx) => (
        <li key={indx}>
          {t.name} - {t.description}
        </li>
      ))}
    </ul>
  );
}

function TodoApp() {
  console.log("Running Todo App");
  const [todos, setTodos] = useState(initialTodos);
  const nameRef = useRef();
  const descriptionRef = useRef();

  function addTodoHandler() {
    let nameValue = nameRef.current.value;
    let descriptionValue = descriptionRef.current.value;

    let newTodos = [...todos]; // Todos se copy banali
    // copy change karne se original todos wont change
    newTodos.push({
      name: nameValue,
      description: descriptionValue,
    });

    setTodos(newTodos);
  }

  return (
    <div>
      <input ref={nameRef} type="text" placeholder="Enter Todo Name" />
      <input
        ref={descriptionRef}
        type="text"
        placeholder="Enter Todo Description"
      />

      <button onClick={addTodoHandler}>Add Todo</button>

      <PrintTodos todos={todos} />
    </div>
  );
}

const App = () => {
  console.log("running app")
  return (
    <div>
      <span id="span">I am a span</span>
      <TodoApp />
    </div>
  );
};

export default App;
