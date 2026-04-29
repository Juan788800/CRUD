export function consultar_tareas() {
    const tareas = JSON.parse(localStorage.getItem('tareas_crud')) || [];
    return tareas;
}