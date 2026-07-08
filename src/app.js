require('dotenv').config();
const express = require('express');
const db = require('./db');
require("./index");
const app = express();
app.use(express.json());

app.get('/', async (req, res) => {
    try { 
        const [rows] = await db.query('SELECT 1 AS ok');
        res.json({ message: 'Server running', database: rows[0].ok === 1 ? 'Connected' : 'Failed' }); 
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    } 
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});