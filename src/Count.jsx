import React, { useState } from "react";

const Count = () => {
  const [count, setCount] = useState(0);

  const handleAdd = () => {
    setCount(count + 1);
  };
  const handleReduce = () => {
    setCount(count - 1);
  };
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleAdd}>add</button>
      {count > 0 ? <button onClick={handleReduce}>reduce</button> : ""}
    </div>
  );
};

export default Count;
