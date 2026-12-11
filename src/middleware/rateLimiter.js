const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
        error: true,
        message: 'Terlalu banyak permintaan dari IP ini. Silakan coba lagi nanti setelah 15 menit.'
    });
  }
});

module.exports = limiter;