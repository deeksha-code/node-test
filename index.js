const express = require("express");
const mysql = require("mysql2");
require("dotenv").config();
const db = require("./db");

const PORT = 3000;

const app = express();



app.get("/", (req, res) => {
  try {
    res.status(200).send({
      message: "Hello",
    });
  } catch (error) {
    console.log("Error", error);
    res.status(500).send({
      message: error,
    });
  }
});

app.get("/api/getUserDetails", (req, res) => {
  try {
    const query = `
    SELECT 
      users.userId,
      users.name AS userName,
      users.salary,
      organizations.name AS organizationName
    FROM users
    INNER JOIN organizations
    ON users.organizationId = organizations.organizationId
  `;
    db.query(query, (err, results) => {
      if (err) {
        console.log("error",err)
        return res.status(500).json({
          message: "Error fetching users",
        });
      }
      console.log("results",results)

      res.json(results);
    });
  } catch (error) {
    console.log("Error", error);
    res.status(500).send({
      message: error,
    });
  }
});

app.listen(PORT, () => {
  console.log(`server is listening on PORT ${PORT}`);
});
