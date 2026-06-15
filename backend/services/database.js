require('dotenv').config();
const mysql = require('mysql2');

const config = mysql.createConnection({
    host: 'atp.fhstp.ac.at',
    port: 8007,
    user: process.env.db_username,
    password: process.env.db_password,
    database: "cc251002",
}).promise();

// function that actually creates the connection between configuration to the database
config.connect(function(err) {
    if (err) throw err;
    console.log('Connected!');
});

module.exports = {config};