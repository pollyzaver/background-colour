import React, { useState } from 'react';
import Welcome from './components/Welcome.jsx';
import Quiz from './components/Quiz.jsx';
import './App.css';

// Данные вопросов прямо в компоненте
const quizQuestions = [
  {
    id: 1,
    question: "Как переводится 'Haus' на русский язык?",
    options: ["Дом", "Кошка", "Стол", "Книга"],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "Выберите правильный артикль для слова 'Mädchen' (девочка)",
    options: ["der", "die", "das", "den"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Как будет 'я изучаю' по-немецки?",
    options: ["Ich lerne", "Du lernst", "Er lernt", "Wir lernen"],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "Что означает слово 'Buch'?",
    options: ["Ручка", "Книга", "Стул", "Окно"],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Выберите правильную форму глагола 'sein' для 'wir' (мы)",
    options: ["bin", "bist", "ist", "sind"],
    correctAnswer: 3
  },
  {
    id: 6,
    question: "Как переводится 'Guten Morgen'?",
    options: ["Добрый вечер", "Доброе утро", "Спокойной ночи", "Добрый день"],
    correctAnswer: 1
  },
  {
    id: 7,
    question: "Какое слово означает 'вода'?",
    options: ["Feuer", "Erde", "Wasser", "Luft"],
    correctAnswer: 2
  }
];

function App() {
  const [quizStarted, setQuizStarted] = useState(false);

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  const handleReturnToWelcome = () => {
    setQuizStarted(false);
  };

  return (
    <div className="App">
      <div className="app-container">
        {!quizStarted ? (
          <Welcome onStartQuiz={handleStartQuiz} />
        ) : (
          <Quiz 
            questions={quizQuestions} 
            onReturnToWelcome={handleReturnToWelcome}
          />
        )}
      </div>
    </div>
  );
}

export default App;