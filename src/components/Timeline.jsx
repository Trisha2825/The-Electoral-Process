import React from 'react';
import { timelineData } from '../data/electionData';
import { Map, Users, Megaphone, FileText, CheckSquare, MessageSquare, Vote, BarChart3 } from 'lucide-react';
import './Timeline.css';

const iconMap = {
  Map: <Map size={24} />,
  Users: <Users size={24} />,
  Megaphone: <Megaphone size={24} />,
  FileText: <FileText size={24} />,
  CheckSquare: <CheckSquare size={24} />,
  MessageSquare: <MessageSquare size={24} />,
  Vote: <Vote size={24} />,
  BarChart3: <BarChart3 size={24} />
};

export default function Timeline() {
  return (
    <div className="timeline-container animate-fade-in">
      <div className="timeline-header">
        <h2>The Electoral Process</h2>
        <p>Follow the journey of an Indian election from start to finish.</p>
      </div>
      
      <div className="timeline">
        {timelineData.map((item, index) => (
          <div key={item.id} className="timeline-item" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="timeline-line"></div>
            <div className="timeline-icon-wrapper">
              <div className="timeline-icon">
                {iconMap[item.icon]}
              </div>
            </div>
            <div className="timeline-content glass-panel">
              <span className="step-number">Step {item.id}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
