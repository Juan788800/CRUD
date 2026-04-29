import { consultar_tareas } from './get.js';

export function modificar_tareas(index, nuevoNombre) {
    const tareas = consultar_tareas();
    tareas[index].nombre = nuevoNombre;
    localStorage.setItem('tareas_crud', JSON.stringify(tareas));
}