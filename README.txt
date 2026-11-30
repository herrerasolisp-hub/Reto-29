# Sistema de Gestión de Calificaciones Escolares

Proyecto desarrollado de forma individual para el **Bloque 29: Encapsulación y abstracción**. Permite registrar estudiantes, administrar materias y calificaciones con validación de rango (`0` a `100`), calcular promedios en tiempo real y alternar entre distintos niveles escolares mediante clases derivadas.

## Funcionalidades

- **Encapsulación con campos privados (`#`)**: las propiedades internas de cada estudiante (`#nombre` y `#calificaciones`) quedan protegidas frente a accesos o modificaciones directas desde fuera de la clase.
- **Getters y setters**:
  - `promedio` (getter): calcula el promedio general al momento de consultarlo.
  - `calificaciones` (getter): devuelve una copia de las materias y calificaciones registradas.
  - `nuevaCalificacion` (setter): valida que la materia y la calificación sean correctas antes de guardarlas.
- **Abstracción y herencia**: la clase base `Estudiante` impide instanciación directa y es extendida por `EstudiantePrimaria` y `EstudianteSecundaria` con sus propios límites de materias y calificaciones mínimas aprobatorias.
- **Gestión de múltiples estudiantes**: almacena a los estudiantes en un arreglo y permite cambiar entre ellos desde un `<select>` conservando sus datos.
- **Menú interactivo en consola (extra)**: función `menuConsola()` disponible en la consola del navegador para operar de forma dinámica.

## Estructura del proyecto

- `index.html`: interfaz principal con formularios para registrar estudiantes y calificaciones, selector de alumno y tabla de boleta en tiempo real.
- `styles.css`: estilos visuales, diseño adaptable y retroalimentación de estados.
- `script.js`: implementación de clases, propiedades privadas, getters/setters, validaciones, actualización del DOM y menú en consola.
- `README.md`: documentación general del proyecto y guía de uso en GitHub.

### 1. Usar el proyecto en GitHub (GitHub Pages)
Una vez activado **GitHub Pages** en la rama `main` (carpeta `/ (root)`), el proyecto se puede usar directamente desde el navegador en su enlace público:

`https://herrerasolisp-hub.github.io/<NOMBRE-DE-TU-REPOSITORIO>/`