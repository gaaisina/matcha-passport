const db = require('../services/database').config;


let getSpots = async() => {
    try {
        let data = await db.query('SELECT * FROM ccl2_spots');
        return data[0]
    } catch(error) {
        throw error;
    }
}

let getSpot = async(id) => {
    try {
        let data = await db.query('SELECT * FROM ccl2_spots WHERE id = ?', [id]);
        let spot = data[0];
        return spot[0]
    } catch(error) {
        throw error;
    }
}

let checkSpotByNameAndCity = async(name, city) => {
    try {
        let data = await db.query('SELECT * FROM ccl2_spots WHERE name = ? AND city = ?',[name, city]);
        // same thing as checking the stamps per user per spot
        let check = data[0];
        return check[0];
    } catch(error) {
        throw error
    }
}
let addSpot = async(spotData) => {
    let {name, city, instagram, created_by} = spotData
    try {
        let data = await db.query('INSERT INTO ccl2_spots(name, city, instagram, created_by) VALUES(?, ?, ?, ?)',[name, city, instagram, created_by]);
        return data[0];
    } catch(error) {
        throw error;
    }
}

let checkUserId = async(created_by) => {
    try {
        let data = await db.query('SELECT * FROM ccl2_spots WHERE created_by = ?', [created_by]);
        let check = data[0];
        return check[0]
    } catch(error) {
        throw error;
    }
}

let editSpot = async(spot, id, user_id) => {
    try {
        let data = await db.query('UPDATE ccl2_spots SET ? WHERE id = ? AND created_by = ? ', [spot, id, user_id]);
        return data[0];
    } catch(error) {
        throw error;
    }
}

let deleteSpot = async(id, user_id) => {
    try {
        let data = await db.query('DELETE FROM ccl2_spots WHERE id = ? AND created_by = ? ', [id, user_id]);
        return data[0]
    } catch(error) {
        throw error;
    }
}

module.exports = {
    getSpots,
    getSpot,
    checkSpotByNameAndCity,
    addSpot,
    checkUserId,
    editSpot,
    deleteSpot
}