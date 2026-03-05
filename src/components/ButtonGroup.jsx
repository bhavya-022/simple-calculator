import React from "react";

const ButtonGroup = ({ calculate }) => {

  return (
    <div className="buttons">

      <button onClick={() => calculate("add")}>Add</button>

      <button onClick={() => calculate("subtract")}>
        Subtract
      </button>

      <button onClick={() => calculate("multiply")}>
        Multiply
      </button>

      <button onClick={() => calculate("divide")}>
        Divide
      </button>

    </div>
  );
};

export default ButtonGroup;