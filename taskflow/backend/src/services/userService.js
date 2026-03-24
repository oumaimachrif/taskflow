const bcrypt = require('bcrypt');

async function hashPassword(password) {
  return bcrypt.hash(password, 4);
}

module.exports = { hashPassword };
