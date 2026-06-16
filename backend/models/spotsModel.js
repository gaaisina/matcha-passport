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

let addSpot = async(spotData) => {
    let {name, address, instagram, image, created_by} = spotData
    try {
        let data = await db.query('INSERT INTO ccl2_spots(name, address, instagram, image, created_by) VALUES(?, ?, ?, ?, ?)',[name, address, instagram, image, created_by]);
        return data[0];
    } catch(error) {
        throw error;
    }
}

let editSpot = async(spot, id) => {
    try {
        let data = await db.query('UPDATE ccl2_spots SET ? WHERE id = ? ', [spot, id]);
        return data[0];
    } catch(error) {
        throw error;
    }
}

let deleteSpot = async(id) => {
    try {
        let data = await db.query('DELETE FROM ccl2_spots WHERE id = ?', [id]);
        return data[0]
    } catch(error) {
        throw error;
    }
}

module.exports = {
    getSpots,
    getSpot,
    addSpot,
    editSpot,
    deleteSpot
}