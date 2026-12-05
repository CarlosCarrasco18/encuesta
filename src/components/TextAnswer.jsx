const TextAnswer = ({ questionId, value, onAnswer }) => {
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <>
      <label htmlFor={`question-${questionId}-answer`}>Tu respuesta</label>
      <textarea
        id={`question-${questionId}-answer`}
        rows={4}
        value={value}
        onChange={handleChange}
      />
    </>
  );
};

export default TextAnswer;
