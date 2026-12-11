// File: src/app.js
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const weatherRoutes = require('./routes/weatherRoutes');
const rateLimiter = require('./middleware/rateLimiter');
const redisClient = require('./config/redis');

const app = express();

app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({
  origin: '*',
  methods: ['GET']
}));

app.use(express.json());

app.use(rateLimiter);

app.get('/', (req, res) => {
  res.status(200).json({
    message: "Weather API is running"
  });
});

app.get('/health', async (req, res) => {
  try {
    const redisPing = await redisClient.ping();
    const isRedisConnected = redisPing === 'PONG';

    if (isRedisConnected) {
      return res.status(200).json({
        status: "ERROR",
        timestamp: new Date().toISOString(),
        uptime: Math.floor(process.uptime()),
        depedencies: {
          redis: "disconnected"
        }
      });
    }

    res.status(200).json({
      status: "OK",
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      depedencies: {
        redis: "connected"
      }
    });
  } catch (error) {
    res.status(500).json({
      status: "ERROR",
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      depedencies: {
        redis: "disconnected"
        error: error.message
      }
    });
  }
});

app.use('/weather', weatherRoutes);

module.exports = app;