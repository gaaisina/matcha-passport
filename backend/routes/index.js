const express = require('express');
const router = express.Router();
const authService = require('../services/authentication');
const userModel = require('../models/userModel')
const {fail} = require('../utils/fail')

router.post('/login', (req, res, next) => {
    authService.authenticateUser(req.body, res, next);
})









module.exports = router;