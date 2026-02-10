// Environment config
const dotenv = require("dotenv");
dotenv.config();

function required(name) {
  const v = process.env[name];
  if (v === undefined) throw new Error(`Missing env var: ${name}`);
  return v;
}


const env = {
  port: parseInt(process.env.PORT || "3000", 10),

  db: {
    host: required("DB_HOST"),
    port: parseInt(process.env.DB_PORT || "3306", 10),
    user: required("DB_USER"),
    password: required("DB_PASSWORD"),
    database: required("DB_NAME"),
  },

  jwt: {
    secret: required("JWT_SECRET"),
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  },

  bcrypt: {
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS || "10", 10),
  },
};

module.exports = { env };
