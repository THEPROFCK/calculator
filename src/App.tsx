import  { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("0");
  const [evaluated, setEvaluated] = useState(false); // track if last action was "="

  const clear = () => {
    setInput("0");
    setEvaluated(false);
  };

  const handleNumber = (num: string) => {
    if (evaluated) {
      // after =, start fresh
      setInput(num);
      setEvaluated(false);
    } else if (input === "0") {
      setInput(num); // replace leading zero
    } else {
      setInput((prev) => prev + num);
    }
  };

  const handleOperator = (op: string) => {
    if (evaluated) {
      setInput((prev) => prev + op); // continue from result
      setEvaluated(false);
    } else {
      // prevent multiple operators (except minus for negatives)
      if (/[+\-*/]$/.test(input)) {
        if (op === "-" && !/[-]$/.test(input)) {
          // allow negative number after operator
          setInput((prev) => prev + op);
        } else {
          // replace last operator with new one
          setInput((prev) => prev.slice(0, -1) + op);
        }
      } else {
        setInput((prev) => prev + op);
      }
    }
  };

  const handleDecimal = () => {
    if (evaluated) {
      setInput("0.");
      setEvaluated(false);
      return;
    }

    const parts = input.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    if (!lastPart.includes(".")) {
      setInput((prev) => prev + ".");
    }
  };

  const calculate = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(input);
      setInput(result.toString());
      setEvaluated(true);
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="container">
      <div id="calculator">
        <div id="display">{input}</div>

        <div className="buttons">
          <button id="clear" onClick={clear} className="span-two">
            AC
          </button>
          <button id="divide" onClick={() => handleOperator("/")}>/</button>
          <button id="multiply" onClick={() => handleOperator("*")}>*</button>

          <button id="seven" onClick={() => handleNumber("7")}>7</button>
          <button id="eight" onClick={() => handleNumber("8")}>8</button>
          <button id="nine" onClick={() => handleNumber("9")}>9</button>
          <button id="subtract" onClick={() => handleOperator("-")}>-</button>

          <button id="four" onClick={() => handleNumber("4")}>4</button>
          <button id="five" onClick={() => handleNumber("5")}>5</button>
          <button id="six" onClick={() => handleNumber("6")}>6</button>
          <button id="add" onClick={() => handleOperator("+")}>+</button>

          <button id="one" onClick={() => handleNumber("1")}>1</button>
          <button id="two" onClick={() => handleNumber("2")}>2</button>
          <button id="three" onClick={() => handleNumber("3")}>3</button>
          <button id="equals" onClick={calculate} className="span-two">
            =
          </button>

          <button id="zero" onClick={() => handleNumber("0")} className="span-two">
            0
          </button>
          <button id="decimal" onClick={handleDecimal}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
