
const stampModel = require('../models/stampModel')
const {fail} = require('../utils/fail')

async function getStamps(req, res, next) {
    try {
        let stamps = await stampModel.getStamps(req.user.id);
        return res.json(stamps)
    } catch(error) {
        console.log(error);
        next(fail(500, 'something went wrong'))
    }
}


async function addStamp(req, res, next) {
    try {
        const stampData = {
            user_id: req.user.id,
            spot_id: req.body.spot_id,
            note: req.body.note
        }
        let stamp = await stampModel.addStamp(stampData)
        return res.json(stamp)
    } catch(error) {
        console.log(error);
        next(fail(500, 'something went wrong'))
    }
}


async function deleteStamp(req, res, next) {
    try {
        let stamp = await stampModel.deleteStamp(req.params.id)
        return res.json(stamp)
    } catch(error) {
        console.log(error);
        next(fail(500, 'something went wrong'))
    }
}

module.exports = {
    getStamps,
    addStamp,
    deleteStamp
}