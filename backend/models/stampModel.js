const db = require('../services/database').config;

let getStamps = async(userId) => {
    try {
        let data = await db.query('SELECT * FROM ccl2_stamps WHERE user_id = ?',[userId]);
        return data[0];
    } catch(error) {
        throw error
    }
}


let addStamp = async(stampData) => {
    let {user_id, spot_id, note} = stampData;
    try {
        let data = await db.query('INSERT INTO ccl2_stamps(user_id, spot_id, visited_on, note) VALUES(?, ?, CURDATE(), ?)', [user_id, spot_id, note])
        return data[0];
    } catch(error) {
        throw error
    }
}


let deleteStamp = async(id) => {
    try {
        let data = await db.query('DELETE FROM ccl2_stamps WHERE id = ?', [id]);
        return data[0]
    } catch(error) {
        throw error
    }
}

module.exports = {
    getStamps,
    addStamp,
    deleteStamp
}