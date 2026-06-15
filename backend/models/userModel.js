const db = require('../services/database').config;
const bcrypt = require('bcrypt');

// we don't want  the controller to access all the users.
// so we will write a function that will sned back users

let getUsers = async () => {
    try {
        let result = await db.query('SELECT * FROM ccl2_users');
        let rows = result[0];
        return rows;
    } catch(error) {
        throw error;
    }
}

let getUser = async (id) => {
    try {
        let result = await db.query('SELECT * FROM ccl2_users WHERE id = ?', [id])
        let rows = result[0];
        let user = rows[0]
        return user;
    } catch(error) {
        throw error;
    }
}

let createUser = async (userData) => {
    let {username, email, password} = userData;
    password = await bcrypt.hash(password, 10);
    try {
        let result = await db.query('INSERT INTO ccl2_users(username, email, password) VALUES (?, ?, ?)', [username, email, password])
        let newUser = result[0];
        return newUser
    } catch(error) {
        throw error;
    }
}


module.exports = {
    getUsers,
    getUser,
    createUser
}
