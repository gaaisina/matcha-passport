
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
                note: req.body.note
            }
            let stamp = await stampModel.addStamp(stampData)
            return res.status(200).json({ message: 'stamp added successfully' })
        } else {
            next(fail(409, 'you have already stamped this spot'));
        }
    } catch(error) {
        console.log(error);
        next(fail(500, 'something went wrong'))
    }
}


async function deleteStamp(req, res, next) {
    try {
        // passing the user id, so only they can delete their own stamps
        let stamp = await stampModel.deleteStamp(req.params.id, req.user.id)
        // since we check the user id in the sql code, we add the affected row check, to seeif anything chnaged
        // if something changed, that means the stamp was deleted
        if (stamp.affectedRows > 0) {
            return res.status(200).json({ message: 'stamp deleted successfully' });
        } else {
            next(fail(404, 'stamp not found'))
        }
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