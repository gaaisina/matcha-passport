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
        let data = await db.query('INSERT INTO ccl2_users(username, email, password) VALUES (?, ?, ?)', [username, email, password])
        let result = data[0];
        return result
    } catch(error) {
        throw error;
    }
}

let editUser = async (user, id) => {
    try {
        let data = await db.query('UPDATE ccl2_users SET ? WHERE id = ?', [user, id])
        let result = data[0];
        return result
    } catch(error) {
        throw error
    }
}

let deleteUser = async (id) => {
    try {
        let data = await db.query('DELETE FROM ccl2_users WHERE id = ?', [id]);
        let result = data[0];
        return result;
    } catch(error) {
        throw error
    }
}



module.exports = {
    getUsers,
    getUser,
    createUser,
    editUser,
    deleteUser
}
