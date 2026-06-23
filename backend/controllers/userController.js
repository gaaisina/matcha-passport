const userModel = require('../models/userModel.js')
const {fail} = require('../utils/fail')
const jwt = require('jsonwebtoken')
require('dotenv').config();
const access_token_secret = process.env.access_token_secret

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
        if (req.user.id == req.params.id) {
            let user = await userModel.getUser(req.params.id);
            console.log(user)
            return res.json(user);
        } else {
            next(fail(403, ' you are not allowed to see this user'))
        }
    } catch(error) {
        console.log(error)
        next(fail(404, 'user not found'))
    }
}

async function createUser(req, res, next) {
    try {
        let user = await userModel.createUser(req.body)
        const accessToken = jwt.sign({id: user.insertId, username: req.body.username}, access_token_secret, {expiresIn: '1h'});
        return res.status(201).json({ message: 'account created successfully' , token: accessToken})
    } catch(error)  {
        console.log(error)
        next(fail(500, 'something went wrong'))
    }
}

async function editUser(req, res, next) {
    try  {
        if (req.user.id == req.params.id) {
            const userObj = {
                username:req.body.username,
                email: req.body.email
            }
            let user = await userModel.editUser(userObj, req.params.id)
            return res.json(user)
        } else {
            next(fail(403, 'you are not allowed to edit this user'))
        }
    } catch(error) {
        console.log(error)
        next(fail(500, 'something went wrong'))
    }
}

async function deleteUser(req, res, next) {
    try {
        if (req.user.id == req.params.id) {
            let user = await userModel.deleteUser(req.params.id);
            return res.json(user)
        } else {
            next(fail(403, 'you are not allowed to delete this user'))
        }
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