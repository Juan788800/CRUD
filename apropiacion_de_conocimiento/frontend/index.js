import { consultar_tareas } from './helpers/get.js';
import { eliminar_tareas } from './helpers/delete.js';
import { crear_tareas } from './helpers/post.js';
import { modificar_tareas } from './helpers/put.js';

// Seleccionar elementos del DOM
const formulario = document.getElementById('taskForm');
const inputTarea = document.getElementById('taskInput');
const listaTareas = document.getElementById('taskList');

// Función para mostrar las tareas en la lista
function mostrarTareas() {
    const tareas = consultar_tareas();
    listaTareas.textContent = '';

    tareas.forEach((tarea, index) => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        const btnEditar = document.createElement('button');
        const btnEliminar = document.createElement('button');

        span.textContent = tarea.nombre;

        btnEditar.textContent = 'Editar';
        btnEditar.classList.add('btn-edit');
        btnEditar.dataset.id = index;

        btnEliminar.textContent = 'Eliminar';
        btnEliminar.classList.add('btn-delete');
        btnEliminar.dataset.id = index;

        li.appendChild(span);
        li.appendChild(btnEditar);
        li.appendChild(btnEliminar);

        listaTareas.appendChild(li);
    });
}

// Evento para guardar
formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const nuevaTarea = inputTarea.value.trim();

    if (nuevaTarea) {
        crear_tareas(nuevaTarea);
        inputTarea.value = '';
        mostrarTareas();
    }
});

// Evento para editar y eliminar
listaTareas.addEventListener('click', (e) => {
    const index = e.target.dataset.id;

    if (e.target.classList.contains('btn-edit')) {
        const nuevoTexto = prompt('ingrese un nuevo nombre para la tarea:');

        if (nuevoTexto && nuevoTexto.trim()) {
            modificar_tareas(index, nuevoTexto.trim());
            mostrarTareas();
        }
    }

    if (e.target.classList.contains('btn-delete')) {
        const confirmar = confirm('¿Desea eliminar esta tarea?');

        if (confirmar) {
            eliminar_tareas(index);
            mostrarTareas();
        }
    }
});

mostrarTareas();