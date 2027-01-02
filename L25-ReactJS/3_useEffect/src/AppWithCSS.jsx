
import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("App");

    fetch("https://dummyjson.com/todos")
      .then((res) => res.json())
      .then(({ todos }) => {
        setTodos(todos);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <div className="todo-container">
        <h1>My Todo List</h1>
        <p className="subtitle">Stay organized and productive!</p>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            Loading todos...
          </div>
        ) : (
          <div className="todo-list">
            {todos.map((t) => {
              return (
                <div className="todo-card" key={t.id}>
                  <div className="todo-header">
                    <span className="todo-id">#{t.id}</span>

                    <span
                      className={
                        t.completed
                          ? "status completed"
                          : "status pending"
                      }
                    >
                      {t.completed ? "Completed" : "Pending"}
                    </span>
                  </div>

                  <h3>{t.todo}</h3>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
