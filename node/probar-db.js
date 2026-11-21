const db = require('./bd');

async function probarConexion() {
    try {
        const resultado = await db.query('SELECT DATABASE() AS base');

        console.log('Conexión exitosa:', resultado);

    } catch (error) {
        console.log('Error de conexión:', error);
    }
}

probarConexion();