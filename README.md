# Encuesta de la clase · Laboratorio 1

Interfaz de la Encuesta de la clase hecha con React 19 y Vite: registro, preguntas y administración, armada con componentes, props y `children`. Todavía no tiene estado: los formularios se ven, pero no guardan nada.

## Cómo ejecutarlo

Necesitas Node 22 o superior.

```bash
npm install
npm run dev
```

Después abre http://localhost:5173/ en el navegador.

## Estructura

```
src/
├── main.jsx
├── App.jsx
├── index.css
├── data/
│   └── questions.js
└── components/
    ├── Header.jsx
    ├── Footer.jsx
    ├── Panel.jsx
    ├── RegisterForm.jsx
    ├── QuestionCard.jsx
    ├── ChoiceOption.jsx
    ├── TextAnswer.jsx
    └── AdminQuestionForm.jsx
```

## Componentes

| Componente | Props | Qué muestra |
|---|---|---|
| Header | — | Título de la app |
| Footer | — | Pie de página |
| Panel | `id`, `title`, `children` | Una sección con su título; agrupa cada pantalla |
| RegisterForm | — | Nombre, correo y carrera |
| QuestionCard | `question`, `number`, `total`, `children` | Una pregunta con su progreso |
| ChoiceOption | `questionId`, `option` | Un radio con su texto |
| TextAnswer | `questionId` | Un cuadro de texto con su etiqueta |
| AdminQuestionForm | — | Formulario para agregar preguntas |

## Uso de IA

Usé Claude (IA de Anthropic) en este laboratorio.

**Qué pedí:**

- Los estilos de `src/index.css`.
- Este README.

**Qué hice yo:** creé el proyecto con Vite luego probé con `npm run dev` (consola, pestaña Accessibility y clic en cada etiqueta) y lo subí a GitHub.

**Qué usé sin cambios:** los estilos de `src/index.css`.
