const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "edutrack",
  password: "8675942310",
  port: 5432,
});

module.exports = pool;