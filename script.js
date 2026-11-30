/**
 * Clase abstracta base para representar a un estudiante.
 * En JavaScript no existe la palabra clave `abstract`, por lo que se impide
 * instanciar `Estudiante` directamente desde su constructor.
 */
class Estudiante {
  // Propiedades privadas encapsuladas con `#`
  #nombre;
  #calificaciones; // Almacena objetos { materia: string, calificacion: number }

  constructor(nombre) {
    if (new.target === Estudiante) {
      throw new Error("No se puede instanciar la clase abstracta Estudiante directamente.");
    }
    this.#nombre = this.#validarNombre(nombre);
    this.#calificaciones = [];
  }

  // Validación interna del nombre
  #validarNombre(nombre) {
    if (typeof nombre !== "string" || nombre.trim().length < 2) {
      throw new Error("El nombre del estudiante debe tener al menos 2 caracteres.");
    }
    return nombre.trim();
  }

  // Getter para obtener el nombre
  get nombre() {
    return this.#nombre;
  }

  // Getter para obtener el nivel escolar (debe implementarse en subclases)
  get nivel() {
    throw new Error("El getter 'nivel' debe ser implementado por la clase derivada.");
  }

  // Getter para obtener la calificación mínima aprobatoria del nivel
  get calificacionMinimaAprobatoria() {
    throw new Error("El getter 'calificacionMinimaAprobatoria' debe ser implementado.");
  }

  // Getter para obtener el límite de materias del nivel
  get limiteMaterias() {
    throw new Error("El getter 'limiteMaterias' debe ser implementado.");
  }

  // Getter dinámico que calcula el promedio general al momento
  get promedio() {
    return this.calcularPromedio();
  }

  // Getter que expone una copia segura del arreglo de calificaciones
  get calificaciones() {
    return this.getCalificaciones();
  }

  // Setter para registrar una calificación mediante objeto { materia, calificacion }
  set nuevaCalificacion(registro) {
    if (!registro || typeof registro !== "object") {
      throw new Error("Se requiere un objeto con { materia, calificacion }.");
    }
    this.agregarCalificacion(registro.materia, registro.calificacion);
  }

  // Valida que la calificación sea un número finito entre 0 y 100
  validarCalificacion(valor) {
    const numero = Number(valor);
    if (valor === "" || valor === null || typeof valor === "boolean" || Number.isNaN(numero) || !Number.isFinite(numero)) {
      throw new Error("La calificación debe ser un número válido.");
    }
    if (numero < 0 || numero > 100) {
      throw new Error("La calificación debe estar entre 0 y 100.");
    }
    return Math.round(numero * 100) / 100;
  }

  // Valida el nombre de la materia
  #validarMateria(materia) {
    if (typeof materia !== "string" || materia.trim().length === 0) {
      throw new Error("Debes ingresar el nombre de una materia.");
    }
    return materia.trim();
  }

  // Método para agregar o actualizar la calificación de una materia
  agregarCalificacion(materia, calificacion) {
    const materiaLimpia = this.#validarMateria(materia);
    const calificacionValida = this.validarCalificacion(calificacion);

    const indiceExistente = this.#calificaciones.findIndex(
      (item) => item.materia.toLowerCase() === materiaLimpia.toLowerCase()
    );

    // Si es una materia nueva, verificar el límite permitido por el nivel escolar
    if (indiceExistente === -1 && this.#calificaciones.length >= this.limiteMaterias) {
      throw new Error(
        `Límite alcanzado: ${this.#nombre} (${this.nivel}) solo permite hasta ${this.limiteMaterias} materias.`
      );
    }

    if (indiceExistente !== -1) {
      this.#calificaciones[indiceExistente].calificacion = calificacionValida;
    } else {
      this.#calificaciones.push({
        materia: materiaLimpia,
        calificacion: calificacionValida
      });
    }

    return this.getCalificaciones();
  }

  // Devuelve una copia de las materias y calificaciones almacenadas
  getCalificaciones() {
    return this.#calificaciones.map((item) => ({ ...item }));
  }

  // Calcula el promedio general de las calificaciones registradas
  calcularPromedio() {
    if (this.#calificaciones.length === 0) {
      return null;
    }
    const suma = this.#calificaciones.reduce((acc, item) => acc + item.calificacion, 0);
    return Math.round((suma / this.#calificaciones.length) * 100) / 100;
  }
}

/**
 * Clase derivada para nivel Primaria:
 * - Límite de 6 materias
 * - Calificación mínima aprobatoria de 60
 */
class EstudiantePrimaria extends Estudiante {
  get nivel() {
    return "Primaria";
  }

  get calificacionMinimaAprobatoria() {
    return 60;
  }

  get limiteMaterias() {
    return 6;
  }
}

/**
 * Clase derivada para nivel Secundaria:
 * - Límite de 8 materias
 * - Calificación mínima aprobatoria de 70
 */
class EstudianteSecundaria extends Estudiante {
  get nivel() {
    return "Secundaria";
  }

  get calificacionMinimaAprobatoria() {
    return 70;
  }

  get limiteMaterias() {
    return 8;
  }
}

// Fábrica para crear instancias según el nivel escolar
function crearEstudiantePorNivel(nombre, nivel) {
  switch (nivel) {
    case "primaria":
      return new EstudiantePrimaria(nombre);
    case "secundaria":
      return new EstudianteSecundaria(nombre);
    default:
      throw new Error(`Nivel escolar no soportado: ${nivel}`);
  }
}

// Arreglo principal que almacena a todos los estudiantes registrados
const estudiantes = [];
let indiceEstudianteActivo = 0;

// Referencias a elementos del DOM
const formEstudiante = document.getElementById("form-estudiante");
const inputNombre = document.getElementById("nombre-estudiante");
const selectNivel = document.getElementById("nivel-estudiante");
const selectorEstudiante = document.getElementById("selector-estudiante");
const infoNivel = document.getElementById("info-nivel");

const formCalificacion = document.getElementById("form-calificacion");
const inputMateria = document.getElementById("materia");
const inputCalificacion = document.getElementById("calificacion");
const mensajeEstado = document.getElementById("mensaje-estado");

const badgeNivel = document.getElementById("badge-nivel");
const tituloBoleta = document.getElementById("titulo-boleta");
const promedioGeneral = document.getElementById("promedio-general");
const cuerpoCalificaciones = document.getElementById("cuerpo-calificaciones");

// Muestra mensajes de retroalimentación al usuario
function mostrarMensaje(texto, tipo = "exito") {
  mensajeEstado.textContent = texto;
  mensajeEstado.className = `mensaje visible ${tipo}`;
}

function limpiarMensaje() {
  mensajeEstado.textContent = "";
  mensajeEstado.className = "mensaje";
}

// Actualiza el menú desplegable (<select>) de estudiantes
function renderizarSelectorEstudiantes() {
  selectorEstudiante.innerHTML = "";

  estudiantes.forEach((est, idx) => {
    const option = document.createElement("option");
    option.value = String(idx);
    option.textContent = `${est.nombre} (${est.nivel})`;
    if (idx === indiceEstudianteActivo) {
      option.selected = true;
    }
    selectorEstudiante.appendChild(option);
  });
}

// Actualiza la boleta, materias y promedio del estudiante seleccionado en tiempo real
function renderizarBoleta() {
  if (estudiantes.length === 0) {
    tituloBoleta.textContent = "Sin estudiantes registrados";
    badgeNivel.textContent = "—";
    promedioGeneral.textContent = "—";
    infoNivel.textContent = "";
    cuerpoCalificaciones.innerHTML = `
      <tr>
        <td colspan="3" class="vacio">Registra un estudiante para comenzar.</td>
      </tr>
    `;
    return;
  }

  const estudiante = estudiantes[indiceEstudianteActivo];
  badgeNivel.textContent = estudiante.nivel;
  tituloBoleta.textContent = estudiante.nombre;

  const listaCalificaciones = estudiante.calificaciones;
  infoNivel.textContent = `Nivel: ${estudiante.nivel} · Materias: ${listaCalificaciones.length}/${estudiante.limiteMaterias} · Mínimo aprobatorio: ${estudiante.calificacionMinimaAprobatoria}`;

  const promedio = estudiante.promedio;
  promedioGeneral.textContent = promedio !== null ? promedio.toFixed(2) : "—";

  if (listaCalificaciones.length === 0) {
    cuerpoCalificaciones.innerHTML = `
      <tr>
        <td colspan="3" class="vacio">Este estudiante aún no tiene calificaciones registradas.</td>
      </tr>
    `;
    return;
  }

  cuerpoCalificaciones.innerHTML = listaCalificaciones
    .map((item) => {
      const aprueba = item.calificacion >= estudiante.calificacionMinimaAprobatoria;
      const claseEstatus = aprueba ? "aprobado" : "reprobado";
      const textoEstatus = aprueba ? "Aprobado" : "No aprobado";
      return `
        <tr>
          <td>${item.materia}</td>
          <td>${item.calificacion}</td>
          <td class="${claseEstatus}">${textoEstatus}</td>
        </tr>
      `;
    })
    .join("");
}

// Evento: registrar un nuevo estudiante
formEstudiante.addEventListener("submit", (evento) => {
  evento.preventDefault();
  limpiarMensaje();

  try {
    const nuevoEstudiante = crearEstudiantePorNivel(inputNombre.value, selectNivel.value);
    estudiantes.push(nuevoEstudiante);
    indiceEstudianteActivo = estudiantes.length - 1;

    renderizarSelectorEstudiantes();
    renderizarBoleta();

    formEstudiante.reset();
    mostrarMensaje(`Estudiante "${nuevoEstudiante.nombre}" registrado en ${nuevoEstudiante.nivel}.`, "exito");
  } catch (error) {
    mostrarMensaje(error.message, "error");
  }
});

// Evento: cambiar de estudiante desde el <select> sin perder datos
selectorEstudiante.addEventListener("change", (evento) => {
  indiceEstudianteActivo = Number(evento.target.value);
  limpiarMensaje();
  renderizarBoleta();
});

// Evento: agregar calificación al estudiante seleccionado
formCalificacion.addEventListener("submit", (evento) => {
  evento.preventDefault();
  limpiarMensaje();

  if (estudiantes.length === 0) {
    mostrarMensaje("Primero debes registrar un estudiante.", "error");
    return;
  }

  const estudiante = estudiantes[indiceEstudianteActivo];

  try {
    // Uso del setter `nuevaCalificacion` para validar y guardar
    estudiante.nuevaCalificacion = {
      materia: inputMateria.value,
      calificacion: inputCalificacion.value
    };

    renderizarBoleta();
    formCalificacion.reset();
    mostrarMensaje(
      `Calificación guardada para ${estudiante.nombre}. Promedio actual: ${estudiante.promedio.toFixed(2)}.`,
      "exito"
    );
  } catch (error) {
    mostrarMensaje(error.message, "error");
  }
});

// Precarga 3 estudiantes iniciales para facilitar las pruebas desde el primer minuto
function precargarDatosIniciales() {
  const ana = new EstudiantePrimaria("Ana López");
  ana.agregarCalificacion("Matemáticas", 95);
  ana.agregarCalificacion("Español", 88);
  ana.agregarCalificacion("Ciencias Naturales", 92);

  const carlos = new EstudianteSecundaria("Carlos Mendoza");
  carlos.agregarCalificacion("Álgebra", 78);
  carlos.agregarCalificacion("Historia", 84);

  const valeria = new EstudianteSecundaria("Valeria Torres");
  valeria.agregarCalificacion("Inglés", 96);
  valeria.agregarCalificacion("Física", 65);

  estudiantes.push(ana, carlos, valeria);
  indiceEstudianteActivo = 0;

  renderizarSelectorEstudiantes();
  renderizarBoleta();
}

/**
 * Extra opcional: menú interactivo en consola para gestionar materias,
 * calificaciones y consultar promedios de manera dinámica.
 */
function menuConsola() {
  let continuar = true;

  while (continuar) {
    const resumenLista = estudiantes
      .map((e, i) => `${i + 1}. ${e.nombre} (${e.nivel}) - Promedio: ${e.promedio ?? "N/A"}`)
      .join("\n");

    const opcion = prompt(
      `=== MENÚ CONSOLA: CALIFICACIONES ===\n` +
      `${resumenLista}\n\n` +
      `1. Seleccionar estudiante\n` +
      `2. Agregar calificación\n` +
      `3. Ver calificaciones y promedio del estudiante actual\n` +
      `4. Registrar nuevo estudiante\n` +
      `0. Salir\n\n` +
      `Elige una opción:`
    );

    if (opcion === null || opcion.trim() === "0") {
      continuar = false;
      console.log("Menú de consola cerrado.");
      break;
    }

    try {
      switch (opcion.trim()) {
        case "1": {
          const idx = Number(prompt("Ingresa el número de estudiante de la lista:")) - 1;
          if (idx < 0 || idx >= estudiantes.length) {
            alert("Número de estudiante no válido.");
          } else {
            indiceEstudianteActivo = idx;
            renderizarSelectorEstudiantes();
            renderizarBoleta();
            alert(`Seleccionado: ${estudiantes[idx].nombre}`);
          }
          break;
        }
        case "2": {
          const est = estudiantes[indiceEstudianteActivo];
          const materia = prompt(`Materia para ${est.nombre}:`);
          const calif = prompt("Calificación (0 a 100):");
          est.nuevaCalificacion = { materia, calificacion: calif };
          renderizarBoleta();
          alert(`Guardado. Nuevo promedio de ${est.nombre}: ${est.promedio}`);
          break;
        }
        case "3": {
          const est = estudiantes[indiceEstudianteActivo];
          console.table(est.calificaciones);
          alert(
            `Estudiante: ${est.nombre} (${est.nivel})\n` +
            `Promedio general: ${est.promedio ?? "Sin calificaciones"}`
          );
          break;
        }
        case "4": {
          const nombre = prompt("Nombre del nuevo estudiante:");
          const nivel = prompt("Nivel ('primaria' o 'secundaria'):")?.toLowerCase().trim();
          const nuevo = crearEstudiantePorNivel(nombre, nivel);
          estudiantes.push(nuevo);
          indiceEstudianteActivo = estudiantes.length - 1;
          renderizarSelectorEstudiantes();
          renderizarBoleta();
          alert(`Registrado: ${nuevo.nombre}`);
          break;
        }
        default:
          alert("Opción no reconocida.");
      }
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  }
}

precargarDatosIniciales();