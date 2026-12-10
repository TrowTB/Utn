
const db = require('../bd');

async function getNovedades() {
    const query = 'SELECT * FROM novedades';
    const rows = await db.query(query);
    return rows;
}
async function insertNovedad(obj) {
    const query = 'INSERT INTO novedades SET ?';
    return db.query(query, [obj]);
}
async function getNovedadById(id) {
    const query = 'SELECT * FROM novedades WHERE id = ?';
    const rows = await db.query(query, [id]);
    return rows[0];
}
async function modificarNovedad(obj, id) {
    const query = 'UPDATE novedades SET ? WHERE id = ?';
    return db.query(query, [obj, id]);
}
async function eliminarNovedad(id) {
    const query = 'DELETE FROM novedades WHERE id = ?';
    return db.query(query, [id]);
}

module.exports = {
    getNovedades,
    insertNovedad,
    getNovedadById,
    modificarNovedad,
    eliminarNovedad
};
