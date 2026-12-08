
import { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculate = async () => {
    setError("");
    setResult(null);

    if (num1 === "" || num2 === "") {
      setError("Please enter both numbers");
      return;
    }

    const endpoint = operator === "+" ? "add" : "subtract";

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/${endpoint}?num1=${encodeURIComponent(num1)}&num2=${encodeURIComponent(num2)}`
      );

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();
      setResult(data.result);

    } catch (err) {
      setError("Backend API is not responding");
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1>Python Calculator</h1>
        <p>React + FastAPI</p>

        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
        >
          <option value="+">Addition (+)</option>
          <option value="-">Subtraction (-)</option>
        </select>

        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <button onClick={calculate}>
          Calculate
        </button>

        {result !== null && (
          <h2>Result: {result}</h2>
        )}

        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}

export default App;
