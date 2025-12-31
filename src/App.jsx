import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    age: "",
    studytime: "",
    failures: "",
    schoolsup: "",
    famsup: "",
    paid: "",
    activities: "",
    internet: "",
    absences: ""
  });

  const [model, setModel] = useState("logistic");
  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const predict = async () => {
    const response = await fetch(
      `https://student-performance-backend-1.onrender.com/predict/${model}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: Number(form.age),
          studytime: Number(form.studytime),
          failures: Number(form.failures),
          schoolsup: Number(form.schoolsup),
          famsup: Number(form.famsup),
          paid: Number(form.paid),
          activities: Number(form.activities),
          internet: Number(form.internet),
          absences: Number(form.absences)
        })
      }
    );

    const data = await response.json();
    setResult(data.prediction);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎓 Student Performance Prediction</h2>

      <select onChange={(e) => setModel(e.target.value)}>
        <option value="logistic">Logistic Regression</option>
        <option value="decision-tree">Decision Tree</option>
      </select>

      <br /><br />

      {Object.keys(form).map((key) => (
        <input
          key={key}
          name={key}
          placeholder={key}
          value={form[key]}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "8px" }}
        />
      ))}

      <button onClick={predict}>Predict</button>

      {result && <h3>Result: {result}</h3>}
    </div>
  );
}

export default App;
