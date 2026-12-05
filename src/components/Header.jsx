const Header = ({ answered, total }) => (
  <header>
    <h1>Encuesta de la clase</h1>
    <p>Programación Integrativa de Componentes Web</p>
    <p className="progress" aria-live="polite">
      Respondiste {answered} de {total} preguntas
    </p>
  </header>
);

export default Header;
