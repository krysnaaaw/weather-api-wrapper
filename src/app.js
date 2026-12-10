// File: src/app.js
const express = require('express');
const weatherRoutes = require('./routes/weatherRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: "Weather API is running"
  });
});

app.use('/weather', weatherRoutes);

module.exports = app;