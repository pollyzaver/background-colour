import React from 'react';

const Results = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getResultMessage = () => {
    if (percentage >= 90) return "Ausgezeichnet! Отлично! 🎉";
    if (percentage >= 70) return "Sehr gut! Очень хорошо! 👍";
    if (percentage >= 50) return "Gut! Хорошо! 👌";
    if (percentage >= 30) return "Nicht schlecht! Неплохо! 💪";
    return "Üben Sie mehr! Занимайтесь больше! 📚";
  };

  const getGermanGrade = () => {
    if (percentage >= 90) return "1 (Sehr gut)";
    if (percentage >= 80) return "2 (Gut)";
    if (percentage >= 70) return "3 (Befriedigend)";
    if (percentage >= 60) return "4 (Ausreichend)";
    return "5 (Nicht bestanden)";
  };

  return (
    <div className="results-container">
      <h1>Результаты викторины</h1>
      <div className="score-percentage">{percentage}%</div>
      <div className="score-text">
        {score} из {totalQuestions} правильных ответов
      </div>
      
      <div className="german-grade">
        Немецкая оценка: {getGermanGrade()}
      </div>
      
      <div className="result-message">
        {getResultMessage()}
      </div>
    </div>
  );
};

export default Results;