# Ex06 BMI Calculator
## Date: 27-11-2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
JS:
```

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

```

CSS:
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #74ebd5, #9face6);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  background: white;
  width: 90%;
  max-width: 450px;
  padding: 35px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

h1 {
  color: #303f9f;
  margin-bottom: 20px;
}

h2 {
  color: #444;
  margin: 15px 0;
}

p {
  color: #666;
  margin: 15px 0;
  line-height: 1.5;
}

form {
  display: flex;
  flex-direction: column;
  text-align: left;
}

label {
  margin: 12px 0 6px;
  font-weight: bold;
  color: #333;
}

input {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 7px;
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: #303f9f;
}

.btn {
  display: inline-block;
  background: #303f9f;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 7px;
  font-size: 16px;
  text-decoration: none;
  cursor: pointer;
  margin-top: 20px;
}

.btn:hover {
  background: #1a237e;
}

.back {
  display: inline-block;
  color: #303f9f;
  text-decoration: none;
  margin-top: 20px;
  font-weight: bold;
}

.back:hover {
  text-decoration: underline;
}

.bmi-value {
  font-size: 45px;
  color: #e91e63;
}

.error {
  color: red;
  font-size: 14px;
}

@media (max-width: 480px) {
  .container {
    padding: 25px 20px;
  }

  h1 {
    font-size: 25px;
  }
}

```


## OUTPUT
![alt text](image.png)

![alt text](image-1.png)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
