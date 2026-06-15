const express = require('express');
const router = express.Router();
// const authService = require('../services/authentication');
// const userModel = require('../models/userModel')

    //we define what we send(the client- the browser in this case)
router.get('/', (req, res) => {
    // what we get
    res.send(`Hello from the index router`);

});


router.post(`/`, (req, res) => {
    console.log(req.body);
    res.send('Received a POST request');
})

function cbC1(req, res, next) {
    console.log(`This is cbC1`);
    next();
}

function cbC2(req, res, next) {
    console.log(`This is cbC2`);
    next();
}

function cbC3(req, res, next) {
    res.send(`This is the response form cbC3`);
}

router.get('/examples/c', cbC1, cbC2, cbC3);



module.exports = router;