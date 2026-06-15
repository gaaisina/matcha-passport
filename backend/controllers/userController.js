const userModel = require('../models/userModel.js')
const {fail} = require('../utils/fail')

async function getUsers(req, res, next) {
    try {
        let users = await userModel.getUsers();
        return res.json(users);
    } catch(error) {
        console.log(error)
        next(fail(500, 'something went wrong'))
    }
}

async function getUser(req, res, next) {
    try {
       let user = await userModel.getUser(req.params.id);
       return res.json(user)
    } catch(error) {
        console.log(error)
        next(fail(404, 'user not found'))
    }
}

async function createUser(req, res, next) {
    try {
        let user = await userModel.createUser(req.body)
        return res.status(201).json(user)
    } catch(error)  {
        console.log(error)
        next(fail(500, 'something went wrong'))
    }
}

async function editUser(req, res, next) {
    try  {
        let user = await userModel.editUser(req.body, req.params.id)
        return res.json(user)
    } catch(error) {
        console.log(error)
        next(fail(500, 'something went wrong'))
    }
}

async function deleteUser(req, res, next) {
    try {
        let user = await userModel.deleteUser(req.params.id);
        return res.json(user)
    } catch(error) {
        console.log(error)
        next(fail(500, "something went wrong"))
    }
}
module.exports = {
    getUsers,
    getUser,
    createUser,
    editUser,
    deleteUser
}