import React, { useState } from "react";
import InputField from "./InputField";
import ButtonGroup from "./ButtonGroup";
import "../styles/Calculator.css";

const Calculator = () => {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (operation) => {

    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      setResult("Enter both numbers");
      return;
    }

    switch(operation) {
      case "add":
        setResult(a + b);
        break;

      case "subtract":
        setResult(a - b);
        break;

      case "multiply":
        setResult(a * b);
        break;

      case "divide":
        if(b === 0){
          setResult("Cannot divide by zero");
        } else {
          setResult(a / b);
        }
        break;

      default:
        setResult("Invalid operation");
    }
  };

  return (
    <div className="calculator">

      <h2>Simple Calculator</h2>

      <InputField
        placeholder="Enter First Number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <InputField
        placeholder="Enter Second Number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <ButtonGroup calculate={calculate} />

      <h3 className="result">Result: {result}</h3>

    </div>
  );
};

export default Calculator;