
const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'demm_2026',
    database: 'biotransit'
});

conexion.connect((error) => {
    if (error) {
        console.log('Error al conectar con MySQL:', error);
        return;
    }

    console.log('Conectado a MySQL');
});

module.exports = conexion;

