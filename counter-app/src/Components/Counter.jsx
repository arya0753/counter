import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };
  const handleDecrement = () => {
    if (count > 0) setCount(count - 1);
  };
  const handleReset = () => {
    setCount(0);
  };

  return (
    <>
      <div className="container">
        <h1 className="heading" style={{ textShadow: "0px 0px 40px navy" , color:"lightblue",fontSize:"50px",WebkitTextStroke:"2px black"}}>Counter App</h1>
        <div className="counterDiv">
            <p className="counter">{count}</p>
        </div>
        
        <div className="buttons">
          <button className="incrementBtn" onClick={handleIncrement}>
            +
          </button>
          <button className="resetBtn" onClick={handleReset}>
            🗘
          </button>

          <button className="decrementBtn" onClick={handleDecrement}>
            -
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;
