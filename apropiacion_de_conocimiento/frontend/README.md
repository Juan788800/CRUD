preguntas de actividad de apropiacion de conocmiento PUNTO C guia CRUD

1. ¿Qué método HTTP usarían para:
• Crear una tarea = post 
• Listar tareas = get 
• Actualizar una tarea = put 
• Eliminar una tarea = delete 

2. ¿Qué información necesitarían enviar al servidor para actualizar o eliminar una
tarea?
    se necesita enviar el identificador de la tarea y los datos nuevos

3. ¿En qué momento debe actualizarse el DOM?
    el DOM se debe actualizar despues de recibir y procesar una respuesta 

4. ¿En qué momento se transforman los datos JSON en elementos HTML?
    Los datos JSON se transforman en elementos HTML después de recibir la respuesta de la API y convertirla con response.json().

5. ¿Qué ocurre primero: se actualiza el DOM o se envía la solicitud al servidor?
    Primero se envía la solicitud al servidor y después, cuando llega la respuesta y se procesa, se actualiza el DOM.

6. ¿Por qué es importante el id en esta operación?
    El id es importante porque permite identificar de manera única cuál tarea se va a eliminar o modificar.

7. ¿Qué diferencia existe entre modificar un dato en el DOM y modificarlo en el servidor?
    Modificar un dato en el DOM solo cambia lo que el usuario ve en la página, es decir, la parte visual de la interfaz. En cambio, modificar un dato en el servidor cambia la información real almacenada para que quede actualizada de forma persistente.

8. Cuando terminen, elaboren un pequeño esquema donde representen:
• Acción del usuario.
• Evento capturado en JavaScript.
• Solicitud HTTP enviada.
• Respuesta del servidor.
• Actualización del DOM.

    Crear: Usuario escribe y guarda → JavaScript captura submit → envía POST → el servidor responde → el DOM muestra la nueva tarea.

    Listar: Usuario abre la página → JavaScript inicia la carga → envía GET → el servidor devuelve JSON → el DOM muestra las tareas.

    Actualizar: Usuario edita una tarea → JavaScript captura click → envía PUT  → el servidor responde → el DOM muestra el cambio.

    Eliminar: Usuario pulsa eliminar → JavaScript captura click → envía DELETE → el servidor confirma → el DOM quita la tarea.


9. ¿Qué operación les resultó más sencilla?
    la mas sencilla fue listar tareas 

10. • ¿Cuál fue la más compleja y por qué?
    la mas compleja fue actualizar tareas, porque hay que identificar correctamente el id 
    
11. • ¿En qué parte del ciclo sintieron mayor dificultad: en la comunicación con la API o
en la manipulación del DOM?
    senti mas dificultad en la manipulacion del DOM

