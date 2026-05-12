const mysql = require("mysql2");
require("dotenv").config();

const connection = mysql.createConnection({
  host: process.env.host,
  user: process.env.user,
  password: process.env.password,
});

connection.connect((err) => {
  if (err) throw err;

  console.log("Connected!");

  // Create Database
  connection.query(
    "CREATE DATABASE IF NOT EXISTS EMPLOYEE",
    (err) => {
      if (err) throw err;

      console.log("Database ready");

      // Use DB
      connection.query("USE EMPLOYEE", (err) => {
        if (err) throw err;

        // Create organizations table
        const orgTable = `
          CREATE TABLE IF NOT EXISTS organizations (
            organizationId INT PRIMARY KEY,
            name VARCHAR(50)
          )
        `;

        connection.query(orgTable, (err) => {
          if (err) throw err;

          console.log("organizations table ready");

          // Create users table
          const usersTable = `
            CREATE TABLE IF NOT EXISTS users (
              userId INT PRIMARY KEY,
              name VARCHAR(50),
              salary INT,
              organizationId INT,
              FOREIGN KEY (organizationId)
              REFERENCES organizations(organizationId)
            )
          `;

          connection.query(usersTable, (err) => {
            if (err) throw err;

            console.log("users table ready");

            // Insert organizations ONLY IF EMPTY
            connection.query(
              "SELECT * FROM organizations",
              (err, results) => {
                if (err) throw err;

                if (results.length === 0) {
                  const orgInsert = `
                    INSERT INTO organizations
                    VALUES
                    (1,'Google'),
                    (2,'Amazon')
                  `;

                  connection.query(orgInsert, (err) => {
                    if (err) throw err;

                    console.log("Organizations inserted");
                  });
                }

                // Insert users ONLY IF EMPTY
                connection.query(
                  "SELECT * FROM users",
                  (err, results) => {
                    if (err) throw err;

                    if (results.length === 0) {
                      const userInsert = `
                        INSERT INTO users
                        VALUES
                        (101,'Deeksha',50000,1),
                        (102,'Rahul',60000,2),
                        (103,'Anu',55000,1)
                      `;

                      connection.query(userInsert, (err) => {
                        if (err) throw err;

                        console.log("Users inserted");

                        connection.end();
                      });
                    } else {
                      console.log("Users already exist");
                      connection.end();
                    }
                  }
                );
              }
            );
          });
        });
      });
    }
  );
});