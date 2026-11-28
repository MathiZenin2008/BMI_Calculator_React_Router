
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div className="container">
      <h1>BODY MASS INDEX</h1>
      <h2>Welcome to BMI Calculator</h2>
      <p>
        Calculate your Body Mass Index and understand
        your health category using your height and weight.
      </p>
      <Link to="/bmi" className="btn">Get Started</Link>
    </div>
  );
}

function BMI() {
  const navigate = useNavigate();

  const [height, setHeight] = React.useState("");
  const [weight, setWeight] = React.useState("");
  const [error, setError] = React.useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || !Number.isFinite(h) ||
        !Number.isFinite(w) || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight.");
      return;
    }

    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);

    navigate("/result", {
      state: { bmi: bmi.toFixed(2), height, weight }
    });
  };

  return (
    <div className="container">
      <h1>BMI CALCULATOR</h1>

      <form onSubmit={calculateBMI}>
        <label>Height (cm)</label>
        <input
          type="number"
          placeholder="Enter your height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          step="any"
          required
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          placeholder="Enter your weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          step="any"
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn">
          Calculate BMI
        </button>
      </form>

      <Link to="/" className="back">Back to Home</Link>
    </div>
  );
}

function Result() {
  const navigate = useNavigate();
  const location = useLocation();

  const data = location.state;

  if (!data) {
    return (
      <div className="container">
        <h2>No BMI result found</h2>
        <button className="btn" onClick={() => navigate("/bmi")}>
          Go to Calculator
        </button>
      </div>
    );
  }

  const bmi = Number(data.bmi);

  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div className="container">
      <h1>BMI RESULT</h1>

      <h2>Your BMI is</h2>
      <h1 className="bmi-value">{bmi}</h1>

      <h2>Category: {category}</h2>

      <p>Height: {data.height} cm</p>
      <p>Weight: {data.weight} kg</p>

      <button
        className="btn"
        onClick={() => navigate("/bmi")}
      >
        Calculate Again
      </button>

      <p>
        <Link to="/" className="back">Home</Link>
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
