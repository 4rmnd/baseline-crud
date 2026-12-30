const express = require("express");
const app = express();
app.use(express.json())
const port = 3000;
const dotenv = require('dotenv').config()
const { Pool } = require("pg")

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
})

app.post('/tugas', (req, res) => {
    const { judul, selesai } = req.body
    pool.query('INSERT INTO tugas (judul, selesai) VALUES ($1, $2) RETURNING *', [judul, selesai])
        .then(hasil => res.json(hasil.rows[0]))
});

app.get('/tugas', (req, res) => {
    pool.query('SELECT * FROM tugas').then(hasil => res.json(hasil.rows))
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}/tugas`);
});