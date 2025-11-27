import React from 'react';

const Welcome = ({ onStartQuiz }) => {
  return (
    <div className="welcome-container">
      <h1>🇩🇪 Викторина по немецкому языку</h1>
      <p>Проверьте свои знания немецкого языка. Опросник состоит из 7 вопросов по базовой лексике и грамматике.</p>
      <button onClick={onStartQuiz} className="start-button">
        Начать викторину
      </button>
    </div>
  );
};

export default Welcome;