const db = require('../config/db');

function requestLogger(req, res, next) {
  if (req.path.includes('/auth')) {
    db.query(
      'INSERT INTO logs (action, details) VALUES ($1, $2)',
      [`${req.method} ${req.path}`, JSON.stringify(req.body)]
    ).catch(() => {});
  }
  next();
}

module.exports = requestLogger;
