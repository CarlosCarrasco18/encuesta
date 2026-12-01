const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <p>
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input id="admin-text" type="text" />
    </p>
    <p>
      <label htmlFor="admin-type">Tipo</label>
      <select id="admin-type">
        <option value="single">Opción única</option>
        <option value="text">Texto</option>
      </select>
    </p>
    <p>
      <label htmlFor="admin-options">Opciones</label>
      <textarea id="admin-options" rows={4} aria-describedby="options-hint" />
    </p>
    <p id="options-hint" className="hint">Escribe una opción por línea.</p>
    <p>
      <input id="admin-required" type="checkbox" />
      <label htmlFor="admin-required">Obligatoria</label>
    </p>
    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
