const db = require('../bd');
const md5 = require('md5');

async function getUsuario(usuario, password) {
    const query = 'SELECT * FROM usuarios WHERE usuario = ? AND password = ?';

    const rows = await db.query(query, [usuario, md5(password)]);

    return rows.length > 0 ? rows[0] : null;
}

module.exports = { getUsuario };