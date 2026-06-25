const db = require('../services/database').config;

let getStamps = async(user_id) => {
    try {
        let data = await db.query('SELECT ccl2_stamps.id, ccl2_stamps.visited_on, ccl2_spots.name, ccl2_spots.city FROM ccl2_stamps JOIN ccl2_spots ON ccl2_stamps.spot_id = ccl2_spots.id WHERE ccl2_stamps.user_id = ?',[user_id]);
        return data[0];
    } catch(error) {
        throw error
    }
}

let checkStampByUserAndSpot = async(user_id, spot_id) => {
    try {
        let data = await db.query('SELECT * FROM ccl2_stamps WHERE user_id = ? AND spot_id = ?',[user_id, spot_id]);
        // the query will return an array with two arrays inside of it()rows and fields
        // if we return just check[0] - it will return the actual rows
        // so we declare a new variable that weill return the foirst matching stamp object
        // in the ROWS array
        let check = data[0]
        return check[0]
    } catch(error) {
        throw error
    }
}

let addStamp = async(stampData) => {
    let {user_id, spot_id} = stampData;
    try {
        let data = await db.query('INSERT INTO ccl2_stamps(user_id, spot_id, visited_on) VALUES(?, ?, CURDATE())', [user_id, spot_id])
        return data[0];
    } catch(error) {
        throw error
    }
}


let deleteStamp = async(id, user_id) => {
    try {
        let data = await db.query('DELETE FROM ccl2_stamps WHERE id = ? AND user_id = ?', [id, user_id]);
        return data[0]
    } catch(error) {
        throw error
    }
}

module.exports = {
    getStamps,
    addStamp,
    deleteStamp,
    checkStampByUserAndSpot
}