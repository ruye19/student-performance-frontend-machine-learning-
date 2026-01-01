import { useState } from "react";
import { Brain, BookOpen, AlertCircle, CheckCircle, XCircle, Loader2, User, Clock, Target, Users, DollarSign, Activity, Wifi, Calendar } from "lucide-react";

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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fieldConfig = {
    age: { label: "Age", icon: User, type: "number", min: 15, max: 22, placeholder: "Enter student age (15-22)" },
    studytime: { label: "Study Time", icon: Clock, type: "number", min: 1, max: 4, placeholder: "Weekly study hours (1-4)" },
    failures: { label: "Past Failures", icon: XCircle, type: "number", min: 0, max: 4, placeholder: "Number of past failures (0-4)" },
    schoolsup: { label: "School Support", icon: BookOpen, type: "select", options: [{value: "", label: "Select..."}, {value: "0", label: "No"}, {value: "1", label: "Yes"}] },
    famsup: { label: "Family Support", icon: Users, type: "select", options: [{value: "", label: "Select..."}, {value: "0", label: "No"}, {value: "1", label: "Yes"}] },
    paid: { label: "Paid Classes", icon: DollarSign, type: "select", options: [{value: "", label: "Select..."}, {value: "0", label: "No"}, {value: "1", label: "Yes"}] },
    activities: { label: "Activities", icon: Activity, type: "select", options: [{value: "", label: "Select..."}, {value: "0", label: "No"}, {value: "1", label: "Yes"}] },
    internet: { label: "Internet Access", icon: Wifi, type: "select", options: [{value: "", label: "Select..."}, {value: "0", label: "No"}, {value: "1", label: "Yes"}] },
    absences: { label: "Absences", icon: Calendar, type: "number", min: 0, max: 93, placeholder: "Number of absences (0-93)" }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const validateForm = () => {
    for (const [key, value] of Object.entries(form)) {
      if (value === "") {
        setError(`Please fill in ${fieldConfig[key].label}`);
        return false;
      }
    }
    return true;
  };

  const predict = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setError("");

    try {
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

      if (!response.ok) {
        throw new Error('Prediction failed');
      }

      const data = await response.json();
      setResult(data.prediction);
    } catch (err) {
      setError("Failed to get prediction. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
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
    setResult("");
    setError("");
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%)', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '1rem' }}>
            <Brain style={{ width: '3rem', height: '3rem', color: '#2563eb', marginRight: '0.75rem' }} />
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>Student Performance Predictor</h1>
          </div>
          <p style={{ color: '#6b7280', fontSize: '1.125rem', margin: 0 }}>Predict academic success using machine learning models</p>
        </div>

        {/* Main Content */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          {/* Form Section */}
          <div style={{ background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: '1rem', padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937', marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
              <Target style={{ width: '1.5rem', height: '1.5rem', color: '#2563eb', marginRight: '0.5rem' }} />
              Student Information
            </h2>

            {/* Model Selection */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Prediction Model</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.2s', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
              >
                <option value="logistic">Logistic Regression</option>
                <option value="decision-tree">Decision Tree</option>
              </select>
            </div>

            {/* Form Fields */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {Object.entries(fieldConfig).map(([key, config]) => {
                const Icon = config.icon;
                return (
                  <div key={key}>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
                      <Icon style={{ width: '1rem', height: '1rem', display: 'inline', marginRight: '0.25rem', color: '#6b7280' }} />
                      {config.label}
                    </label>
                    {config.type === "select" ? (
                      <select
                        name={key}
                        value={form[key]}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.2s', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                      >
                        {config.options.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={config.type}
                        name={key}
                        value={form[key]}
                        onChange={handleChange}
                        placeholder={config.placeholder}
                        min={config.min}
                        max={config.max}
                        style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '1rem', transition: 'all 0.2s', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button
                onClick={predict}
                disabled={loading}
                style={{ flex: 1, backgroundColor: '#2563eb', color: 'white', fontWeight: '600', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', transition: 'all 0.2s', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.5 : 1 }}
              >
                {loading ? (
                  <>
                    <Loader2 style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem', animation: 'spin 1s linear infinite' }} />
                    Predicting...
                  </>
                ) : (
                  <>
                    <Brain style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem' }} />
                    Predict
                  </>
                )}
              </button>
              <button
                onClick={resetForm}
                style={{ backgroundColor: '#e5e7eb', color: '#1f2937', fontWeight: '600', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', transition: 'all 0.2s', cursor: 'pointer' }}
              >
                Reset
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', display: 'flex', alignItems: 'center' }}>
                <AlertCircle style={{ width: '1.25rem', height: '1.25rem', color: '#dc2626', marginRight: '0.5rem' }} />
                <span style={{ color: '#991b1b' }}>{error}</span>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Result Card */}
            <div style={{ background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: '1rem', padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937', marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
                <CheckCircle style={{ width: '1.5rem', height: '1.5rem', color: '#2563eb', marginRight: '0.5rem' }} />
                Prediction Result
              </h2>

              {result ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '6rem', height: '6rem', borderRadius: '50%', marginBottom: '1rem', backgroundColor: result === "PASS" ? '#dcfce7' : '#fef2f2' }}>
                    {result === "PASS" ? (
                      <CheckCircle style={{ width: '3rem', height: '3rem', color: '#16a34a' }} />
                    ) : (
                      <XCircle style={{ width: '3rem', height: '3rem', color: '#dc2626' }} />
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem', color: result === "PASS" ? '#16a34a' : '#dc2626' }}>
                    {result}
                  </h3>
                  <p style={{ color: '#6b7280' }}>
                    {result === "PASS" 
                      ? "The student is likely to pass the course!" 
                      : "The student may need additional support to pass."
                    }
                  </p>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: '#6b7280' }}>
                  <Brain style={{ width: '4rem', height: '4rem', margin: '0 auto 1rem', color: '#d1d5db' }} />
                  <p>Fill in the student information and click "Predict" to see the result</p>
                </div>
              )}
            </div>

            {/* Info Card */}
            <div style={{ background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: '1rem', padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>About the Models</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#6b7280' }}>
                <div>
                  <strong style={{ color: '#374151' }}>Logistic Regression:</strong>
                  <p style={{ marginTop: '0.25rem' }}>A statistical model that predicts binary outcomes based on linear relationships between variables.</p>
                </div>
                <div>
                  <strong style={{ color: '#374151' }}>Decision Tree:</strong>
                  <p style={{ marginTop: '0.25rem' }}>A machine learning model that makes predictions by learning simple decision rules from data features.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
