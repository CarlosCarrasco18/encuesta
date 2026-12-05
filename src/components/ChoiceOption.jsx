const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const handleChange = () => {
    onAnswer(questionId, option.value);
  };

  return (
    <label className="choice-option">
      <input
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={handleChange}
      />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
