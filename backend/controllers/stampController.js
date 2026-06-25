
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
        let stampExists = await stampModel.checkStampByUserAndSpot(req.user.id, req.body.spot_id);
        if (!stampExists) {
            const stampData = {
                user_id: req.user.id,
                spot_id: req.body.spot_id,
            }
            let stamp = await stampModel.addStamp(stampData)
            return res.status(200).json({message: 'stamp added successfully'})
        } else {
            next(fail(409, 'you have already stamped this spot'));
        }
    } catch (error) {
        console.log(error);
        next(fail(500, 'something went wrong'))
    }
}

module.exports = {
    getStamps,
    addStamp
}