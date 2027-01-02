import React, { useEffect } from "react";

const App = () => {
  useEffect(() => {
    fetch("http://localhost:3333/todos")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      });
  }, []);
  return <div>Todo App</div>;
};

export default App;
