import React, { useState } from 'react';
import { quizData } from '../data/electionData';
import { CheckCircle2, XCircle, Award, RefreshCw } from 'lucide-react';
import './Quiz.css';

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswerOptionClick = (index) => {
    if (isAnswered) return; // Prevent multiple clicks

    setSelectedAnswer(index);
    setIsAnswered(true);

    if (index === quizData[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizData.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const question = quizData[currentQuestion];

  return (
    <div className="quiz-container animate-fade-in">
      <div className="quiz-header">
        <h2>Test Your Knowledge</h2>
        <p>How well do you know the Indian election system?</p>
      </div>

      <div className="quiz-panel glass-panel">
        {showScore ? (
          <div className="score-section animate-fade-in">
            <Award size={64} className="award-icon" />
            <h3>Quiz Completed!</h3>
            <p className="score-text">
              You scored {score} out of {quizData.length}
            </p>
            
            <div className="score-feedback">
              {score === quizData.length ? "Perfect! You're an election expert." :
               score >= quizData.length / 2 ? "Good job! You know the basics well." :
               "Keep learning! Review the timeline and flashcards."}
            </div>

            <button className="btn btn-primary mt-4" onClick={restartQuiz}>
              <RefreshCw size={18} /> Retake Quiz
            </button>
          </div>
        ) : (
          <>
            <div className="question-section">
              <div className="question-count">
                <span>Question {currentQuestion + 1}</span>/{quizData.length}
              </div>
              <div className="question-text">{question.question}</div>
            </div>

            <div className="answer-section">
              {question.options.map((option, index) => {
                let buttonClass = 'answer-btn';
                if (isAnswered) {
                  if (index === question.correctAnswer) {
                    buttonClass += ' correct';
                  } else if (index === selectedAnswer) {
                    buttonClass += ' incorrect';
                  }
                }

                return (
                  <button
                    key={index}
                    className={buttonClass}
                    onClick={() => handleAnswerOptionClick(index)}
                    disabled={isAnswered}
                  >
                    {option}
                    {isAnswered && index === question.correctAnswer && <CheckCircle2 size={20} className="icon-correct" />}
                    {isAnswered && index === selectedAnswer && index !== question.correctAnswer && <XCircle size={20} className="icon-incorrect" />}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="explanation-section animate-fade-in">
                <h4>Explanation:</h4>
                <p>{question.explanation}</p>
                <button className="btn btn-primary next-btn" onClick={handleNextQuestion}>
                  {currentQuestion + 1 === quizData.length ? 'Finish' : 'Next Question'}
                </button>
              </div>
            )}
            
            <div className="quiz-progress">
               <div 
                  className="quiz-progress-bar" 
                  style={{ width: `${((currentQuestion + (isAnswered ? 1 : 0)) / quizData.length) * 100}%` }}
               ></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
