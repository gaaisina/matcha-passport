require('dotenv').config();
const mysql = require('mysql2');

const config = mysql.createPool({
    host: 'atp.fhstp.ac.at',
    port: 8007,
    user: process.env.db_username,
    password: process.env.db_password,
    database: "cc251002",
}).promise();


module.exports = {config};