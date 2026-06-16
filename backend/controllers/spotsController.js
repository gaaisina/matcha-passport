const spotsModel = require('../models/spotsModel.js')
const {fail} = require('../utils/fail');

async function getSpots(req, res, next) {
    try {
        let spots = await spotsModel.getSpots();
        return res.json(spots)
    } catch(error) {
        console.log(error)
        next(fail(500, 'something went wrong'))
    }
}

async function getSpot(req, res, next) {
    try {
        let spot = await spotsModel.getSpot(req.params.id);
        return res.json(spot)
    } catch(error) {
        console.log(error)
        next(fail(404, 'spot not found'));
    }
}

async function addSpot(req, res, next) {
    try {
        let spot = await spotsModel.addSpot(req.body)
        return res.json(spot)
    } catch(error) {
        next(fail(500, 'something went wrong'));
    }
}

async function editSpot(req, res, next) {
    try {
        let spot = await spotsModel.editSpot(req.body, req.params.id);
        return res.json(spot)
    } catch(error) {
        next(fail(500,'something went wrong'))
    }
}

async function deleteSpot(req, res, next) {
    try {
        let spot = await spotsModel.deleteSpot(req.params.id);
        return res.json(spot)
    } catch {
        next(fail(500, 'something went wrong'));
    }
}
module.exports = {
    getSpots,
    getSpot,
    addSpot,
    editSpot,
    deleteSpot
}