const express = require('express');
const router = express.Router();
const authService = require('../services/authentication');
const stampController = require('../controllers/stampController');


router.use(authService.authenticateJWT);
router.get('/', stampController.getStamps)
router.post('/', stampController.addStamp)


module.exports = router;