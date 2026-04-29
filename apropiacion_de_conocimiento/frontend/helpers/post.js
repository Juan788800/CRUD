import { consultar_tareas } from './get.js';

export function crear_tareas(nombre) {
    const tareas = consultar_tareas();
    const nuevaTarea = { nombre };
    tareas.push(nuevaTarea);
    localStorage.setItem('tareas_crud', JSON.stringify(tareas));
}