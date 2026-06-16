const jwt = require('jsonwebtoken');
require('dotenv').config();
const bcrypt = require('bcrypt');
const { fail } = require('../utils/fail');
const access_token_secret = process.env.access_token_secret;
const db = require('../services/database').config;

// async function where we check the text password that the user typed in to the one in db
// bcrypt extracts the salt from hashed pw in databse
// and applies it to the one that the user typed in and comapres them
async function checkPassword(password, hash) {
    let pw = await bcrypt.compare(password, hash);
    return pw;
}

// pass the object with email and password as parameters,
// check them and create a json token
async function authenticateUser({email, password}, res, next) {
    try {
        // a db.query always returns rows and field, amd we don't need the fields for this
        let data = await db.query('SELECT * FROM ccl2_users WHERE email = ?', [email])
        let rows = data[0] // the array of matching user(rows)
        let user = rows[0] // the actual user object with the matching email
        if(!user) {
            return next(fail(404, 'user not found'))
        }
        if(await checkPassword(password, user.password)) {
            const accessToken = jwt.sign({id: user.id, username: user.username}, access_token_secret, {expiresIn: '1h'});
            res.status(200).json({token: accessToken})
        } else {
            return next(fail(401, 'email or password incorrect'))
        }
    } catch(error) {
        console.log(error)
        next(fail(500, 'something went wrong'))
    }
}

async function authenticateJWT(req, res, next) {
    const token = req.headers['authorization'].split(' ')[1];

    if (token) {
        jwt.verify(token, access_token_secret, (err, payload) => {
            if (err) {
                return next(fail(403,'token is invalid'))
            }
            req.user = payload;
            next(); // go to the route handler
        })
    } else {
        return next(fail(401, 'token not provided'))
    }
}


module.exports = {
    authenticateUser,
    authenticateJWT
}