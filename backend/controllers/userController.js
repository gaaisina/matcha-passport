const userModel = require('../models/userModel.js')

async function getUsers(req, res, next) {
    try {
        let users = await userModel.getUsers();
        return res.json(users);
    } catch {
        res.sendStatus(500)
    }
}

async function getUser(req, res, next) {
    try {
       let user = await userModel.getUser(req.params.id);
       return res.json(user)
    } catch {
        res.sendStatus(500)
    }
}

async function createUser(req, res, next) {
    try {
        let user = await userModel.createUser(req.body)
        return res.status(201).json(user)
    } catch  {
        res.sendStatus(500)
    }
}
module.exports = {
    getUsers,
    getUser,
    createUser
}