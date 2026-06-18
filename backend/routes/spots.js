const express = require('express');
const router = express.Router();
const authService = require('../services/authentication');
const spotsController = require('../controllers/spotsController');


router.get('/', spotsController.getSpots)
router.get('/:id', spotsController.getSpot)

// adding the authenticate j=hwt speartely into each method
// because if we just put ut above it, the royter will never allow the unauthenticated users to
// view the reviews, because they are also located at /spots
router.post('/', authService.authenticateJWT, spotsController.addSpot)
router.patch('/:id', authService.authenticateJWT, spotsController.editSpot)
router.delete('/:id', authService.authenticateJWT, spotsController.deleteSpot)


module.exports = router;