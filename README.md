# Encuesta de la clase · Laboratorio 2

Aplicación en React (con Vite) para la encuesta de la clase de Programación Integrativa de Componentes Web: un registro, tres preguntas y un formulario de administración. En el Laboratorio 2 le agregué estado y eventos: las respuestas se guardan en `App`, el encabezado muestra cuántas preguntas llevas respondidas y el botón «Borrar mis respuestas» las borra todas.

## Cómo ejecutarlo

Necesitas tener instalado [Node.js](https://nodejs.org/) 22 LTS o superior (ya trae npm). En la carpeta del proyecto:

```bash
npm install
npm run dev
```

Se abre en el navegador en http://localhost:5173/, la dirección que muestra la terminal al arrancar.

Para revisar el proyecto:

```bash
npm run lint
npm run build
```

`npm run lint` revisa el código con oxlint y `npm run build` genera la versión para publicar en la carpeta `dist/`.

## Estructura

```
src
├── App.jsx
├── components
│   ├── AdminQuestionForm.jsx
│   ├── ChoiceOption.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Panel.jsx
│   ├── QuestionCard.jsx
│   ├── RegisterForm.jsx
│   └── TextAnswer.jsx
├── data
│   └── questions.js
├── index.css
└── main.jsx
```

## Componentes

| Componente | Props | Qué muestra |
|---|---|---|
| Header | `answered`, `total` | El título «Encuesta de la clase», el nombre de la materia y el progreso «Respondiste X de Y preguntas», dentro de una región `aria-live="polite"` para que el lector de pantalla anuncie cada cambio. |
| Footer | Ninguna | El pie con «Universidad de las Fuerzas Armadas ESPE · 2026». |
| Panel | `title`, `children` | Una `<section>` con el título en un `<h2>` y debajo lo que recibe en `children`. El `id` del título lo genera `useId`, y la sección lo usa en `aria-labelledby` para tomar su nombre. |
| RegisterForm | Ninguna | El formulario de registro: nombre, correo (con la pista «Usa tu correo institucional.») y carrera, y el botón «Comenzar encuesta». Por ahora es solo la vista. |
| QuestionCard | `question`, `number`, `total`, `children` | Un `<fieldset>` con el texto de la pregunta en el `<legend>` (con `*` si es obligatoria), el texto «Pregunta N de M» enlazado con `aria-describedby` y, dentro, las opciones o el campo de texto que recibe en `children`. |
| ChoiceOption | `questionId`, `option`, `checked`, `onAnswer` | Un botón de radio con el texto de la opción (`option.label`). Sale marcado según `checked` y, al elegirlo, avisa con `onAnswer(questionId, option.value)`. |
| TextAnswer | `questionId`, `value`, `onAnswer` | La etiqueta «Tu respuesta» y un `<textarea>` que muestra `value`. Cada vez que se escribe, avisa con `onAnswer(questionId, event.target.value)`. |
| AdminQuestionForm | Ninguna | El formulario para agregar preguntas: texto, tipo (opción única o texto), opciones (una por línea), la casilla «Obligatoria» y el botón «Agregar pregunta». Por ahora es solo la vista. |

## Eventos y estado

- Dónde vive `answers` y qué forma tiene: en `App.jsx`, con `useState({})`. Vive ahí porque `App` es el dueño del dato: lo necesitan el encabezado, las tres preguntas y el botón de borrar. Es un objeto que usa el `id` de cada pregunta como clave y guarda la respuesta como valor: el `value` de la opción elegida en las preguntas 1 y 2, y el texto escrito en la 3. Empieza vacío (`{}`); con las tres respondidas queda, por ejemplo, así: `{ 1: "2to5", 2: "lit", 3: "Una app para mi curso" }`.
- Qué datos bajan por props, y a qué componente va cada uno:
  - `answered` y `total` → `Header`.
  - `title` y `children` → cada `Panel` (Registro, Preguntas y Administración).
  - `question`, `number`, `total` y `children` → cada `QuestionCard`.
  - `questionId`, `option` y `checked` → cada `ChoiceOption`. `checked` lo calcula `App` comparando la respuesta guardada con el valor de la opción, por ejemplo `answers[questions[0].id] === questions[0].options[0].value`.
  - `questionId` y `value` → `TextAnswer`. `value` es `answers[questions[2].id] || ""`.
  - `onAnswer` → `ChoiceOption` y `TextAnswer`. Es la función `handleAnswer` de `App`, que baja para que los hijos puedan avisar.
  - `Footer`, `RegisterForm` y `AdminQuestionForm` no reciben props.
- Qué sube, desde qué componentes y con qué función: suben avisos, nunca el state. `ChoiceOption` llama `onAnswer(questionId, option.value)` cuando se elige su radio, y `TextAnswer` llama `onAnswer(questionId, event.target.value)` cada vez que se escribe; los dos lo hacen desde su propio `handleChange`, conectado al `onChange` del campo. En los dos casos el aviso llega a `handleAnswer`, en `App`, que es la única función que cambia `answers`. Sigo la convención del libro: la prop `onAnswer` dice qué pasó y `handleAnswer` decide qué se hace con eso.
- Cómo se reemplaza el state sin mutarlo: `handleAnswer` no modifica el objeto que ya existe, construye uno nuevo:

  ```js
  setAnswers((prev) => ({ ...prev, [questionId]: value }));
  ```

  `...prev` copia todas las respuestas que ya había y `[questionId]: value` agrega o reemplaza solo la de esa pregunta (los corchetes hacen que la clave sea el valor de `questionId`, no la palabra «questionId»). Si hiciera `answers[questionId] = value`, React recibiría el mismo objeto, no vería ningún cambio y la pantalla no se actualizaría. Uso la forma funcional del setter (`prev`) para que React me pase siempre el valor más reciente del state.
- Cómo se calcula el progreso del encabezado: no se guarda en otro state; se calcula en cada render a partir de `answers`, así no hay dos verdades sobre el mismo dato:

  ```js
  const answered = Object.values(answers).filter(
    (answer) => answer.trim() !== "",
  ).length;
  const total = questions.length;
  ```

  `Object.values` da un array con las respuestas guardadas, `filter` se queda solo con las que tienen texto y `length` las cuenta. El filtro hace falta porque, si escribes en la pregunta 3 y luego borras todo, la clave `3` sigue en `answers` con `""`, y sin él contaría como respondida. `total` es el número de preguntas de `questions.js` (3). Los dos bajan a `Header`, que muestra «Respondiste {answered} de {total} preguntas».
- Cómo funciona «Borrar mis respuestas»: es un `<button type="button">` en el panel de preguntas, con `onClick={handleClear}`. `handleClear` llama `setAnswers({})`, que reemplaza el state por un objeto vacío nuevo. En el siguiente render ningún radio queda marcado (todos los `checked` dan `false`), el `<textarea>` se vacía porque su `value` pasa a ser `""` y el encabezado vuelve a «Respondiste 0 de 3 preguntas». Mientras no hay nada respondido, el botón está deshabilitado (`disabled={answered === 0}`).
- Por qué las opciones siguen escritas a mano: porque todavía no las genero con `Array.map`. Para crear los `ChoiceOption` a partir del array `options` de cada pregunta hay que recorrerlo con `map` y darle a cada opción su `key`, y eso es del capítulo IV del libro («Renderizar un array con Array.map» y «Entender el prop key»), que este laboratorio todavía no usa. Por eso en `App.jsx` cada `ChoiceOption` está escrito uno por uno, con `questions[0].options[0]`, `[1]` y `[2]`. Los datos ya están en `questions.js` como array, así que cuando use `map` solo tendré que cambiar `App.jsx`.

## Uso de IA

Usé Claude, de Anthropic.

**Qué pedí:**

- Ayuda para hacer los estilos de `src/index.css`: colores, espacios, los paneles, los formularios, los botones, el foco visible y que se vea bien en pantallas pequeñas.
- Ayuda con tres cosas que pedía el laboratorio y que no supe resolver con lo que tiene el libro:
  1. `event.target.value`, en `TextAnswer.jsx`. El laboratorio pide que `TextAnswer` reciba `value` y avise con `onChange`, y para eso hay que leer lo que se escribió. El libro explica que React le pasa al manejador un evento sintético, pero no cómo sacar de él el texto: eso es parte de los campos controlados (`value` + `onChange`).
  2. `|| ""`, en el `value` que `App` le pasa a `TextAnswer`. Es JavaScript, no React: si la pregunta 3 todavía no tiene respuesta (`undefined`), usa `""`. Así el `<textarea>` siempre recibe un texto y React lo controla desde el principio. Sin él, al pulsar «Borrar mis respuestas» el `value` volvería a ser `undefined`, React dejaría de controlar el campo y el texto se quedaría escrito aunque `answers` ya esté vacío.
  3. `.trim()`, al calcular el progreso en `App.jsx`. También es JavaScript: quita los espacios del principio y del final de un texto. Sirve para que una respuesta hecha solo de espacios no cuente como respondida.
- Ayuda para redactar este README a partir de mi código.

**Qué hice yo:**

Todo lo demás del código lo hice yo siguiendo el libro *React sin magia*: los componentes y sus props, el state `answers` en `App`, los manejadores `handleAnswer` y `handleClear`, la prop de evento `onAnswer` en `ChoiceOption` y `TextAnswer`, el `checked` de cada opción, el cálculo del progreso (menos el `.trim()`) y el botón «Borrar mis respuestas».
