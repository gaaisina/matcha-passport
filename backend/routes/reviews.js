const express = require("express");
const router = express.Router();
const authService = require('../services/authentication');
const reviewsController = require('../controllers/reviewController');

router.get('/:spotId/reviews', reviewsController.getReviews);

router.post('/:spotId/reviews', authService.authenticateJWT, reviewsController.addReview);


module.exports = router;
