const express = require("express");
const connection = require("./db");

const app = express();

app.get("/users", (req, res) => {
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

  connection.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching users"
      });
    }

    res.json(results);
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

// 1. Configure connection settings
// const connection = mysql.createConnection({
//   host: process.env.host,
//   user: process.env.user,
//   password: process.env.password,
// //   database:  process.env.database
// });

// console.log("connection",connection)
// 2. Connect and run a query
// connection.connect((err) => {
//   if (err) throw err;
//   console.log('Connected to MySQL!');

// //   connection.query('SELECT * FROM users', (err, results) => {
// //     console.log(results);
// //   });
//     connection.query("CREATE DATABASE EMPLOYEE",(err,result)=>{
//           console.log("result",result);
//     });

//     connection.query("USE EMPLOYEE",(err,result)=>{
//           console.log("result",result);
//     });

//     connection.query("CREATE TABLE organizations (organizationId INTEGER PRIMARY KEY,name VARCHAR(10));");
//     connection.query("CREATE TABLE users (userId INTEGER PRIMARY KEY,name VARCHAR(10),salary INTEGER,organizationId INTEGER REFERENCES organizations(organizationId));");

// //users and organization
// //list all the users along with their organization details
// });

// connection.connect((err) => {
//   if (err) throw err;

//   console.log("Connected to MySQL!");

//   // Create Database
//   connection.query("CREATE DATABASE IF NOT EXISTS EMPLOYEE", (err, result) => {
//     if (err) throw err;

//     console.log("Database created or already exists");

//     // Use Database
//     connection.query("USE EMPLOYEE", (err) => {
//       if (err) throw err;

//       console.log("Using EMPLOYEE database");

//       // Create organizations table
//       const createOrgTable = `
//         CREATE TABLE IF NOT EXISTS organizations (
//           organizationId INT PRIMARY KEY,
//           name VARCHAR(50)
//         )
//       `;

//       connection.query(createOrgTable, (err) => {
//         if (err) throw err;

//         console.log("organizations table created");

//         // Create users table
//         const createUsersTable = `
//           CREATE TABLE IF NOT EXISTS users (
//             userId INT PRIMARY KEY,
//             name VARCHAR(50),
//             salary INT,
//             organizationId INT,
//             FOREIGN KEY (organizationId)
//             REFERENCES organizations(organizationId)
//           )
//         `;

//         connection.query(createUsersTable, (err) => {
//           if (err) throw err;

//           console.log("users table created");

//           // Insert data into organizations
//           const insertOrganizations = `
//             INSERT INTO organizations (organizationId, name)
//             VALUES
//             (1, 'Google'),
//             (2, 'Amazon')
//           `;

//           connection.query(insertOrganizations, (err) => {
//             if (err) throw err;

//             console.log("Organizations inserted");

//             // Insert data into users
//             const insertUsers = `
//               INSERT INTO users (userId, name, salary, organizationId)
//               VALUES
//               (101, 'Deeksha', 50000, 1),
//               (102, 'Rahul', 60000, 2),
//               (103, 'Anu', 55000, 1)
//             `;

//             connection.query(insertUsers, (err) => {
//               if (err) throw err;

//               console.log("Users inserted");

//               // JOIN Query
//               const joinQuery = `
//                 SELECT
//                   users.userId,
//                   users.name AS userName,
//                   users.salary,
//                   organizations.name AS organizationName
//                 FROM users
//                 INNER JOIN organizations
//                 ON users.organizationId = organizations.organizationId
//               `;

//               connection.query(joinQuery, (err, results) => {
//                 if (err) throw err;

//                 console.log("Joined Data:");
//                 console.table(results);

//                 connection.end();
//               });
//             });
//           });
//         });
//       });
//     });
//   });
// });