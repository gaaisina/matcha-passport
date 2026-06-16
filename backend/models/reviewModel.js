const db = require('../services/database').config;

let getReviews = async(spotId) => {
    try {
        let data = await db.query('SELECT * FROM ccl2_reviews WHERE spot_id = ?', [spotId])
        return data[0]
    } catch(error) {
        throw error;
    }
}


let addReview = async(reviewData) => {
    let {spot_id, user_id, text, rating} =  reviewData
    try {
        let data = await db.query('INSERT INTO ccl2_reviews(spot_id, user_id, text, rating) VALUES(?, ?, ?, ?)', [spot_id, user_id, text, rating]);
        return data[0];
    } catch(error) {
        throw error;
    }
}





module.exports = {
    getReviews,
    addReview
}
