import React from "react";
import { useState } from "react";

const App = () => {
  // Input via useState
  const [movie, setMovie] = useState("");

  function movieHandler(ev) {
    setMovie(ev.target.value);
  }

  return (
    <div>
      <div>Movie : {movie.length > 0 ? movie : "-"}</div>
      {/* At all point react knows input box ki value */}
      {/* <input onChange={movieHandler} type="text" placeholder="Enter movie" /> */}
      <input
        onChange={(ev) => setMovie(ev.target.value)}
        type="text"
        placeholder="Enter movie"
      />
    </div>
  );
};

export default App;