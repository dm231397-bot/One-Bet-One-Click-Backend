const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.API_KEY; // Set this in Render environment

// Base route to check backend
app.get('/', (req, res) => {
  res.send('Backend running successfully');
});

// Fetch football matches/odds
app.get('/api/football', async (req, res) => {
  try {
    // Replace the URL below with the Odds API football endpoint
    const response = await axios.get('https://api.the-odds-api.com/v4/sports/soccer_epl/odds/', {
      params: {
        apiKey: API_KEY,
        regions: 'uk,us',      // Example: regions you want
        markets: 'h2h,spreads,totals', // Example markets
        oddsFormat: 'decimal'  // decimal odds
      }
    });

    res.json(response.data);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch football odds' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
