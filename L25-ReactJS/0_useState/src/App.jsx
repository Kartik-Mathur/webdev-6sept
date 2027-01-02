import React, { useState } from 'react'

const App = () => {
  const [cnt, setCnt] = useState(0);

  let countClickHandler = ()=>{
    console.log("Updating Counter");
    // setCnt(cnt+1);
    // setCnt(cnt+1);
    // setCnt(cnt+1);
    setCnt(prevCnt => prevCnt+1);
    setCnt(prevCnt => prevCnt+1);
    setCnt(prevCnt => prevCnt+1);
    console.log(cnt);
  }
  return (
    <div>
      <div>{cnt}</div>
      <button onClick={countClickHandler}>Click Me</button>
    </div>
  )
}

export default App
