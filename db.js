const mysql = require("mysql2");

// 1. Configure connection settings
const connection = mysql.createConnection({
  host: process.env.host,
  user: process.env.user,
  password: process.env.password,
  database:  process.env.database
});

connection.connect((err) => {
  if (err) {
    console.log("Database connection failed");
    return;
  }

  console.log("MySQL Connected");
});

module.exports = connection;