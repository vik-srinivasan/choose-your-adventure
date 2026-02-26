function ChoiceButtons({ choices, onChoice, disabled }) {
  if (!choices || choices.length === 0) return null;

  const riskColors = {
    low: 'risk-low',
    medium: 'risk-medium',
    high: 'risk-high',
  };

  const riskLabels = {
    low: 'Safe',
    medium: 'Risky',
    high: 'Dangerous',
  };

  return (
    <div className="choice-buttons">
      {choices.map((choice, index) => (
        <button
          key={index}
          className={`choice-button ${riskColors[choice.risk] || 'risk-medium'}`}
          onClick={() => onChoice(choice, index)}
          disabled={disabled}
        >
          <span className="choice-text">{choice.text}</span>
          <span className={`choice-risk ${riskColors[choice.risk] || 'risk-medium'}`}>
            {riskLabels[choice.risk] || 'Unknown'}
          </span>
        </button>
      ))}
    </div>
  );
}

export default ChoiceButtons;
