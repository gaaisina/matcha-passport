function fail(statusCode, message) {
    // create a new error with the message that we get
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
}

module.exports = { fail };