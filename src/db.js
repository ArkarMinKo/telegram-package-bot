const mysql = require('mysql2/promise');
require('dotenv').config();
const pool = mysql.createPool(
    { 
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        waitForConnections: true,
        connectionLimit: 10 
    }
);

pool.getConnection((err, connection) => {
  if (err) {
    console.error("DB connection failed:", err);
  } else {
    console.log("MySQL Pool Connected!");
    connection.release(); // return connection to pool
  }
});

module.exports = pool;