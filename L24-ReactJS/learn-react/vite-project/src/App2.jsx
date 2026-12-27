import React, { useState } from 'react'

function Counter(){
  console.log("Running Counter Function")
  let count = 0;

  function clickHandler(){
    count++; // Changing this variable doesn't update DOM
    console.log(count);
  }

  return <div>
    {count}
    <button onClick={clickHandler}>Update</button>
  </div>
}

function NewCounter(){
  console.log("Running NewCounter Function")
  // Jiske change hone se DOM change ho we call them state variables
  // count is immutable, that means it can only be updated via setCount
  // We cannot do this count++ or count = count+1
  // useState is called as HOOK
  const [count, setCount] = useState(0);

  function clickHandler(){
    setCount(count+1);
  }

  return <div>
    {count}
    <button onClick={clickHandler}>Update</button>
  </div>
}

const App = () => {
  return (
    <div>
      {/* <Counter /> */}
      <NewCounter/>
    </div>
  )
}

export default App
