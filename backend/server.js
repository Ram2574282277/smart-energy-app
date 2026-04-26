const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to generate random number within range
const getRandomInRange = (min, max) => {
  return Math.random() * (max - min) + min;
};

// State to keep track of trend data over time
let trendData = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(i).padStart(2, '0')}:00`,
  usage: parseFloat(getRandomInRange(2.0, 8.0).toFixed(2))
}));

// API Endpoint for stats
app.get('/api/stats', (req, res) => {
  const currentUsage = parseFloat(getRandomInRange(1.5, 9.5).toFixed(2));
  const activeDevices = Math.floor(getRandomInRange(5, 20));
  const monthlyCost = parseFloat(getRandomInRange(80, 250).toFixed(2));

  // Shift trend data: remove oldest, add new hour data based on current usage
  const lastTime = trendData[trendData.length - 1].time;
  let nextHour = (parseInt(lastTime.split(':')[0], 10) + 1) % 24;
  
  trendData.shift();
  trendData.push({
    time: `${String(nextHour).padStart(2, '0')}:00`,
    usage: currentUsage
  });

  res.json({
    currentUsage,
    activeDevices,
    monthlyCost,
    trendData
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
