let tareas = [
    {
        id: 1,
        Nombre: "Tarea 1",
        Fecha: "2025-07-16",
        EstaCompleta: true,
        Descripcion: ""
    },
    {
        id: 2,
        Nombre: "Tarea 2",
        Fecha: "2025-07-20",
        EstaCompleta: false,
        Descripcion: ""
    }
];

function obtenerTodas() {
    return tareas;
}

function consultarPorId(id) {
    return tareas.find(t => t.id === id);
}

function crearTarea(tarea) {
    tarea.id = Math.max(...tareas.map(t => t.id), 0) + 1;
    tarea.EstaCompleta = false;
    tarea.Fecha = new Date().toISOString().split('T')[0];
    tareas.push(tarea);
    return tareas;
}

function actualizarTarea(id, datos) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        tarea.Nombre = datos.Nombre;
        tarea.Descripcion = datos.Descripcion;
    }
    return tareas;
}

function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    return tareas;
}

module.exports = {
    obtenerTodas,
    consultarPorId,
    crearTarea,
    actualizarTarea,
    eliminarTarea
};
