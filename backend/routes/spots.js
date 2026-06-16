const express = require('express');
const router = express.Router();
const authService = require('../services/authentication');
const spotsController = require('../controllers/spotsController');


router.get('/', spotsController.getSpots)
router.get('/:id', spotsController.getSpot)

router.use(authService.authenticateJWT);
router.post('/', spotsController.addSpot)
router.patch('/:id', spotsController.editSpot)
router.delete('/:id', spotsController.deleteSpot)


module.exports = router;