const express = require('express');
const router = express.Router();
const repo = require('./tareasRepo');


// Obtener todas las tareas
router.get('/tareas', (req, res) => {
    res.json(repo.obtenerTodas());
});

// Obtener tarea por ID
router.get('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = repo.consultarPorId(id);

    if (!tarea) {
        return res.status(404).send(`Tarea con id ${id} no existe`);
    }

    res.json(tarea);
});

// Crear nueva tarea
router.post('/tareas', (req, res) => {
    const tarea = req.body;
    const lista = repo.crearTarea(tarea);
    res.json(lista);
});

// Actualizar tarea
router.put('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tareaExistente = repo.consultarPorId(id);

    if (!tareaExistente) {
        return res.status(404).send(`Tarea con id ${id} no existe`);
    }

    const lista = repo.actualizarTarea(id, req.body);
    res.status(202).json(lista);
});

// Eliminar tarea
router.delete('/delete/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = repo.consultarPorId(id);

    if (!tarea) return res.status(404).send();

    const lista = repo.eliminarTarea(id);
    res.json(lista);
});

module.exports = router;
