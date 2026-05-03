import React, { useState } from 'react';
import { flashcardData } from '../data/electionData';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import './Flashcards.css';

export default function Flashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcardData.length);
    }, 150); // Wait for card to start flipping back before changing content
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcardData.length) % flashcardData.length);
    }, 150);
  };

  const currentCard = flashcardData[currentIndex];

  return (
    <div className="flashcards-container animate-fade-in">
      <div className="flashcards-header">
        <h2>Election Glossary</h2>
        <p>Learn the key terms of the Indian electoral system.</p>
      </div>

      <div className="flashcard-viewer">
        <div 
          className={`flashcard ${isFlipped ? 'flipped' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className="flashcard-inner">
            {/* Front of Card */}
            <div className="flashcard-front glass-panel">
              <span className="card-category">{currentCard.category}</span>
              <h3>{currentCard.term}</h3>
              <div className="flip-hint">
                <RotateCcw size={16} />
                <span>Click to flip</span>
              </div>
            </div>

            {/* Back of Card */}
            <div className="flashcard-back glass-panel">
              <span className="card-term-small">{currentCard.term}</span>
              <p>{currentCard.definition}</p>
            </div>
          </div>
        </div>

        <div className="flashcard-controls">
          <button className="btn btn-secondary icon-btn" onClick={handlePrev}>
            <ChevronLeft size={20} />
          </button>
          
          <div className="card-counter">
            {currentIndex + 1} / {flashcardData.length}
          </div>
          
          <button className="btn btn-secondary icon-btn" onClick={handleNext}>
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${((currentIndex + 1) / flashcardData.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
