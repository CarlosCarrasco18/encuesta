const RegisterForm = () => (
  <form className="register-form">
    <p>
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" type="text" />
    </p>
    <p>
      <label htmlFor="register-email">Correo</label>
      <input id="register-email" type="email" aria-describedby="email-hint" />
    </p>
    <p id="email-hint" className="hint">Usa tu correo institucional.</p>
    <p>
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" type="text" />
    </p>
    <button type="submit">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;
