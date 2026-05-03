import React, { useState, useEffect, useRef } from 'react';
import { chatScript } from '../data/electionData';
import { Send, Bot, User, RefreshCcw } from 'lucide-react';
import './Chat.css';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const addNextMessage = () => {
    if (currentStep >= chatScript.length) return;

    const nextMessage = chatScript[currentStep];
    
    if (nextMessage.sender === 'bot') {
      setIsTyping(true);
      // Simulate typing delay for bot
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, nextMessage]);
        setCurrentStep(prev => prev + 1);
      }, 1500);
    } else {
      // User message gets added immediately, but we wait for user to click "Send Next"
      setMessages(prev => [...prev, nextMessage]);
      setCurrentStep(prev => prev + 1);
    }
  };

  // Start the chat automatically
  useEffect(() => {
    if (currentStep === 0 && messages.length === 0) {
      addNextMessage();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Automatically trigger bot responses after a user message
  useEffect(() => {
    if (currentStep > 0 && currentStep < chatScript.length) {
      const nextMessage = chatScript[currentStep];
      if (nextMessage.sender === 'bot') {
        addNextMessage();
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  const handleUserSend = () => {
    if (currentStep < chatScript.length && chatScript[currentStep].sender === 'user') {
      addNextMessage();
    }
  };

  const restartChat = () => {
    setMessages([]);
    setCurrentStep(0);
    setIsTyping(false);
  };

  const isUserTurn = currentStep < chatScript.length && chatScript[currentStep].sender === 'user';
  const chatFinished = currentStep >= chatScript.length;

  return (
    <div className="chat-container animate-fade-in">
      <div className="chat-header-section">
        <h2>Iterative Chat Guide</h2>
        <p>Follow the conversation to understand the election flow.</p>
      </div>

      <div className="chat-interface glass-panel">
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-bubble-wrapper ${msg.sender} animate-fade-in`}>
              <div className="chat-avatar">
                {msg.sender === 'bot' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={`chat-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="chat-bubble-wrapper bot animate-fade-in">
              <div className="chat-avatar"><Bot size={20} /></div>
              <div className="chat-bubble bot typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-controls">
          {chatFinished ? (
            <button className="btn btn-secondary w-100" onClick={restartChat}>
              <RefreshCcw size={18} /> Restart Conversation
            </button>
          ) : (
            <button 
              className={`btn btn-primary w-100 send-btn ${!isUserTurn ? 'disabled' : ''}`} 
              onClick={handleUserSend}
              disabled={!isUserTurn}
            >
              {isUserTurn ? (
                <><span>Send:</span> "{chatScript[currentStep].text}" <Send size={18} /></>
              ) : (
                'Waiting for guide...'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
