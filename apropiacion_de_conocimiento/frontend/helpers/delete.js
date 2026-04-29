import { consultar_tareas } from './get.js';

export function eliminar_tareas(index) {
    const tareas = consultar_tareas();
    tareas.splice(index, 1);
    localStorage.setItem('tareas_crud', JSON.stringify(tareas));
}