import React, { useState } from 'react'
import './CounterTask.css'

function CounterTask() {
  const [state, setState] = useState(0);

  function increment() {
    setState(state + 1);
  }

  function decrement() {
    if (state > 0) {
      setState(state - 1);
    }
  }


  return (
    <div className="counter-container">
      <h2 className="counter-text">Counter: {state}</h2>
      <button className="counter-btn" onClick={increment}>
        Increase +
      </button>
      <button className="counter-btn" onClick={decrement}>
        Decrease -
      </button>
    </div>
  );
}

export default CounterTask
