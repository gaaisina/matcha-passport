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
        let nameAndCityCheck = await spotsModel.checkSpotByNameAndCity(req.body.name, req.body.city);
        if (!nameAndCityCheck) {
            const spotData = {
                name: req.body.name,
                city: req.body.city,
                instagram: req.body.instagram,
                created_by: req.user.id
            }
            let spot = await spotsModel.addSpot(spotData)
            return res.json(spot)
        } else {
            next(fail(409, 'the spot with the same name and city has already been added'))
        }

    } catch(error) {
        console.log(error)
        next(fail(500, 'something went wrong'));
    }
}

async function editSpot(req, res, next) {
    try {
        let checkUserId = await spotsModel.checkUserId(req.body.created_by);
        if (checkUserId) {
            let spot = await spotsModel.editSpot(req.body, req.params.id, req.user.username);
            return res.json(spot)
        } else {
            next(fail(401, 'you are not allowed to edit this spot'))
        }
    } catch(error) {
        next(fail(500,'something went wrong'))
    }
}

async function deleteSpot(req, res, next) {
    try {
        let checkUserId = await spotsModel.checkUserId(req.body.created_by)
        if (checkUserId) {
            let spot = await spotsModel.deleteSpot(req.params.id, req.user.username);
            return res.json(spot)
        } else {
            next(fail(401, 'you are not allowed to delete this spot'))
        }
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