const reviewModel = require('../models/reviewModel');
const {fail} = require('../utils/fail')

async function getReviews(req, res, next) {
    try {
        let reviews = await reviewModel.getReviews(req.params.spotId);
        return res.json(reviews)
    } catch(error) {
        console.log(error)
        next(fail(500, 'something went wrong'));
    }
}


async function addReview(req, res, next) {
    try {
        const reviewData = {
            spot_id: req.params.spotId,
            user_id: req.user.id,
            text: req.body.text,
            rating: req.body.rating
        }
        let review = await reviewModel.addReview(reviewData);
        return res.status(201).json({ message: 'review added successfully' });
    } catch(error) {
        console.log(error)
        next(fail(500, 'something went wrong'));
    }
}




module.exports = {
    getReviews,
    addReview
}
