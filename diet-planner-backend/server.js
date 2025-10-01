// server.js
const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.post('/generate-diet', async (req, res) => {
  const { goal, weight, height, age, gender, activityLevel, healthCondition } = req.body;

  // Generate a prompt for the AI model
  let prompt = `Create a personalized Ayurvedic diet plan for a ${age}-year-old ${gender} weighing ${weight} kg and ${height} cm tall. `;
  if (goal === 'weight-loss') {
    prompt += `The goal is weight loss with an activity level of ${activityLevel}. `;
  } else if (goal === 'weight-gain') {
    prompt += `The goal is weight gain with an activity level of ${activityLevel}. `;
  } else if (goal === 'health-condition') {
    prompt += `The goal is to manage ${healthCondition}. `;
  }
  prompt += 'Include recommended foods, meal timings, and additional tips.';

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/completions',
      {
        model: 'text-davinci-003',
        prompt: prompt,
        max_tokens: 500,
        temperature: 0.7,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
      }
    );

    const dietPlan = response.data.choices[0].text.trim();
    res.json({ dietPlan });
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    res.status(500).json({ error: 'Failed to generate diet plan' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});