// src/App.js
import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [goal, setGoal] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [activityLevel, setActivityLevel] = useState('');
  const [healthCondition, setHealthCondition] = useState('');
  const [dietPlan, setDietPlan] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/generate-diet', {
        goal,
        weight,
        height,
        age,
        gender,
        activityLevel,
        healthCondition,
      });
      setDietPlan(response.data.dietPlan);
    } catch (error) {
      console.error('Error generating diet plan:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-gray-50 rounded-lg shadow-md">
      <h1 className="text-xl font-bold mb-4 text-center text-green-700">AI Diet Planner</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-2 font-medium">Select Goal:
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full p-2 mt-1 border rounded"
            >
              <option value="">Select</option>
              <option value="weight-loss">Weight Loss</option>
              <option value="weight-gain">Weight Gain</option>
              <option value="health-condition">Health Condition</option>
            </select>
          </label>
        </div>

        {(goal === 'weight-loss' || goal === 'weight-gain') && (
          <>
            <div>
              <label className="block mb-2 font-medium">Weight (kg):
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full p-2 mt-1 border rounded"
                />
              </label>
            </div>
            <div>
              <label className="block mb-2 font-medium">Height (cm):
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full p-2 mt-1 border rounded"
                />
              </label>
            </div>
            <div>
              <label className="block mb-2 font-medium">Age:
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full p-2 mt-1 border rounded"
                />
              </label>
            </div>
            <div>
              <label className="block mb-2 font-medium">Gender:
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full p-2 mt-1 border rounded"
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </label>
            </div>
            <div>
              <label className="block mb-2 font-medium">Activity Level:
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className="w-full p-2 mt-1 border rounded"
                >
                  <option value="">Select</option>
                  <option value="sedentary">Sedentary</option>
                  <option value="light">Light</option>
                  <option value="moderate">Moderate</option>
                  <option value="active">Active</option>
                </select>
              </label>
            </div>
          </>
        )}

        {goal === 'health-condition' && (
          <div>
            <label className="block mb-2 font-medium">Health Condition:
              <select
                value={healthCondition}
                onChange={(e) => setHealthCondition(e.target.value)}
                className="w-full p-2 mt-1 border rounded"
              >
                <option value="">Select</option>
                <option value="fever">Fever</option>
                <option value="cough">Cough</option>
                <option value="digestion">Digestion Issues</option>
              </select>
            </label>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full p-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          {loading ? 'Generating...' : 'Generate Diet Plan'}
        </button>
      </form>

      {dietPlan && (
        <div className="mt-4 p-4 border border-green-300 bg-white rounded">
          <h2 className="text-lg font-bold mb-2">Your Diet Plan</h2>
          <pre className="whitespace-pre-wrap">{dietPlan}</pre>
        </div>
      )}
    </div>
  );
}

export default App;