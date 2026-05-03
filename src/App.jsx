import React, { useState } from 'react';
import Timeline from './components/Timeline';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';
import Chat from './components/Chat';
import { BookOpen, HelpCircle, GitCommit, PlayCircle, MessageSquare } from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('timeline');
  const [started, setStarted] = useState(false);

  if (!started) {
    return (
      <div className="landing-page animate-fade-in">
        <div className="landing-content glass-panel">
          <div className="logo-container">
            <div className="ashoka-chakra"></div>
          </div>
          <h1>Indian Election<br/><span className="text-gradient">Edu-Guide</span></h1>
          <p>An interactive journey through the world's largest democratic process. Learn how elections work, understand key terminology, and test your knowledge.</p>
          <button className="btn btn-primary start-btn" onClick={() => setStarted(true)}>
            <PlayCircle size={20} />
            Start Learning
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header glass-panel">
        <div className="header-logo" onClick={() => setStarted(false)}>
          <div className="ashoka-chakra-small"></div>
          <span>Election<span className="text-gradient">Guide</span></span>
        </div>
        
        <nav className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'timeline' ? 'active' : ''}`}
            onClick={() => setActiveTab('timeline')}
          >
            <GitCommit size={18} />
            <span>Process</span>
          </button>
          <button 
            className={`nav-tab ${activeTab === 'flashcards' ? 'active' : ''}`}
            onClick={() => setActiveTab('flashcards')}
          >
            <BookOpen size={18} />
            <span>Glossary</span>
          </button>
          <button 
            className={`nav-tab ${activeTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setActiveTab('quiz')}
          >
            <HelpCircle size={18} />
            <span>Quiz</span>
          </button>
          <button 
            className={`nav-tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <MessageSquare size={18} />
            <span>Chat Guide</span>
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'timeline' && <Timeline />}
        {activeTab === 'flashcards' && <Flashcards />}
        {activeTab === 'quiz' && <Quiz />}
        {activeTab === 'chat' && <Chat />}
      </main>

      <footer className="app-footer">
        <p>Created for educational purposes based on Election Commission of India guidelines.</p>
      </footer>
    </div>
  );
}

export default App;
