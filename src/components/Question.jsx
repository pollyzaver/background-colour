import React from 'react';

const Question = ({ 
  question, 
  currentQuestion, 
  totalQuestions, 
  selectedAnswer, 
  onAnswerSelect 
}) => {
  return (
    <div className="question-container">
      <div className="progress">
        Вопрос {currentQuestion} из {totalQuestions}
      </div>
      
      <h2 className="question-text">{question.question}</h2>
      
      <div className="options-container">
        {question.options.map((option, index) => (
          <div 
            key={index}
            className={`option ${selectedAnswer === index ? 'selected' : ''}`}
            onClick={() => onAnswerSelect(index)}
          >
            <span className="option-letter">
              {String.fromCharCode(65 + index) + ') '}
            </span>
            <span className="option-text">{option}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Question;