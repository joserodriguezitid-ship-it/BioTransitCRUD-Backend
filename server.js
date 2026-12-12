
const express = require('express');
const cors = require('cors');
const conexion = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// CONSULTAR ESTUDIANTES
app.get('/estudiantes', (req, res) => {
    conexion.query('SELECT * FROM estudiantes', (error, resultados) => {
        if (error) {
            return res.status(500).send(error);
        }

        res.json(resultados);
    });
});

// REGISTRAR ESTUDIANTE
app.post('/estudiantes', (req, res) => {
    const { matricula, nombre, carrera, estado } = req.body;

    const sql = 'INSERT INTO estudiantes (matricula, nombre, carrera, estado) VALUES (?, ?, ?, ?)';

    conexion.query(sql, [matricula, nombre, carrera, estado], (error, resultado) => {
        if (error) {
            return res.status(500).send(error);
        }

        res.json({ mensaje: 'Estudiante registrado correctamente' });
    });
});

// MODIFICAR ESTUDIANTE
app.put('/estudiantes/:id', (req, res) => {
    const { matricula, nombre, carrera, estado } = req.body;
    const { id } = req.params;

    const sql = 'UPDATE estudiantes SET matricula = ?, nombre = ?, carrera = ?, estado = ? WHERE id = ?';

    conexion.query(sql, [matricula, nombre, carrera, estado, id], (error, resultado) => {
        if (error) {
            return res.status(500).send(error);
        }

        res.json({ mensaje: 'Estudiante actualizado correctamente' });
    });
});

// ELIMINAR ESTUDIANTE
app.delete('/estudiantes/:id', (req, res) => {
    const { id } = req.params;

    conexion.query('DELETE FROM estudiantes WHERE id = ?', [id], (error, resultado) => {
        if (error) {
            return res.status(500).send(error);
        }

        res.json({ mensaje: 'Estudiante eliminado correctamente' });
    });
});

// INICIAR SERVIDOR
app.listen(3000, () => {
    console.log('Servidor funcionando en el puerto 3000');
});
