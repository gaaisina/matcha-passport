// ============================================================
// app.js — THE MAIN FILE. The server starts here.
// Creates Express app
// Everything in the project gets plugged in here:
// middleware, routes, error handling, database, WebSockets.
// Node runs this file with `node app.js` or `npm start`.
// ============================================================

const express = require('express'); // Express is the framework that handles HTTP requests
const app = express();              // create the actual application
const port = 3000;                  // port number — like a door number on the server
const fs = require('fs');           // Node's built-in file system module (used for log file)
const morgan = require('morgan');   // logs every incoming HTTP request (great for debugging)
const cors = require('cors');       // controls which frontend URLs are allowed to call this backend
const path = require('path');       // safely builds file paths that work on any OS

// ----- CORS (Cross-Origin Resource Sharing) -----
// Browsers BLOCK requests from one website to another by default.
// CORS tells the browser: "these specific frontend URLs are allowed to talk to me."
// Without this, the React/Vue frontend would get blocked errors in the console.
app.use(cors({
    origins: [
        'http://localhost:5173',
        'https://cc251002-11229.node.ustp.cloud',
        'https://cc251002-11229.node.fhstp.cc'
    ],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
}));



// ----- BODY PARSER -----
// Without this, req.body is always undefined.
// bodyParser reads the request body and makes it available as a JS object.
const bodyParser = require('body-parser');
app.use(bodyParser.json());                       // This lets Express read JSON data from the frontend.
app.use(bodyParser.urlencoded({ extended: true })); // It is useful when data comes from normal HTML forms.

// ----- DATABASE -----
// Simply importing this file triggers the DB connection on startup.
// The pool is then available to every model that requires it.
const db = require('./services/database');



// ----- REQUEST LOGGING (Morgan) -----
// Logs every request. Two streams:
//   'combined' format → writes detailed logs to a file (for production audit)
//   'short' format    → prints concise logs to the terminal (for development)
const accessLogStream = fs.createWriteStream(
    path.join(__dirname, './logs/requests.log'),
    { flags: 'a' } // 'a' = append — old logs are kept when the server restarts
);
app.use(morgan('combined', { stream: accessLogStream })); // file logging
app.use(morgan('short'));                                  // terminal logging

// ----- ROUTES -----
// Routes define what happens when a specific URL is called.
// Each router is a separate file responsible for a group of related endpoints.
// app.use('/prefix', router) means all routes in that file start with that prefix.

const indexRouter = require('./routes/index');
app.use('/', indexRouter);                  // handles: POST /login, GET /, misc demos

const usersRouter = require('./routes/users');
app.use('/users', usersRouter);   // handles: GET/POST /users, GET/PATCH/DELETE /users/:id

const spotsRouter = require('./routes/spots');
app.use('/spots', spotsRouter)

const reviewsRouter = require('./routes/reviews');
app.use('/spots', reviewsRouter);

const stampsRouter = require('./routes/stamps');
app.use('/passport', stampsRouter);

// ----- GLOBAL ERROR HANDLER -----
// Express recognises error-handling middleware by the 4-parameter signature (err, req, res, next).
// Whenever any route/middleware calls next(err) or next(fail(...)), the error lands here.
//
// Logic:
//   - If the error has a statusCode we set (400–599), it was intentional → use that code + message
//   - Otherwise it's an unexpected crash → hide details, return generic 500
const errorHandler = (err, req, res, next) => {
    console.error(err); // always log the full error server-side for debugging
    const code = err.statusCode;
    const fromController = typeof code === "number" && code >= 400 && code < 600;
    const statusCode = fromController ? code : 500;
    const message = fromController ? err.message : 'Internal Server Error';
    res.status(statusCode).json({ error: { message } });
};
app.use(errorHandler);

// ----- START THE SERVER -----
// app.listen() starts the HTTP server on the given port.
app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});

