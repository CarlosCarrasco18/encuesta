const TextAnswer = ({ questionId }) => (
  <>
    <label htmlFor={`question-${questionId}-answer`}>Tu respuesta</label>
    <textarea id={`question-${questionId}-answer`} rows={4} />
  </>
);

export default TextAnswer;
