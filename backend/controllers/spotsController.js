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
            return res.status(200).json({ message: 'spot added successfully' })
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
        // Whitelist the editable fields instead of passing req.body straight through.
        // This stops a client from sneaking in fields we don't want them to change —
        // e.g. created_by (which would let them steal/reassign ownership) or any other column.
        // The endpoint's contract is now explicit: only these three fields can be edited.
        const editedData = {
            name: req.body.name,
            city: req.body.city,
            instagram: req.body.instagram
        }
        // pass the user id from the verified jwt
        let spot = await spotsModel.editSpot(editedData, req.params.id, req.user.id);
        // checking the affected rows, to see if anything changed, if something changed then return the json
        // if an error wa returned, that means that the id of the logged in user  didn't match the ine who created the spot and they cant edit or delete it
        if (spot.affectedRows > 0) {
            return res.status(200).json({ message: 'spot updated successfully' });
        } else {
            next(fail(403, 'you are not allowed to edit this spot'))
        }
    } catch(error) {
        next(fail(500,'something went wrong'))
    }
}

async function deleteSpot(req, res, next) {
    try {
        let spot = await spotsModel.deleteSpot(req.params.id, req.user.id);
        if (spot.affectedRows > 0) {
        return res.status(200).json({ message: 'spot deleted successfully' });
        } else {
            next(fail(403, 'you are not allowed to delete this spot'))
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