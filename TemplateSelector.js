// components/TemplateSelector.js
import React from 'react';

const TemplateSelector = ({ selectedTemplate, onTemplateChange }) => {
  const templates = [
    { id: 'modern', name: 'Modern', color: '#3B82F6' },
    { id: 'classic', name: 'Classic', color: '#10B981' },
    { id: 'minimal', name: 'Minimal', color: '#6B7280' },
    { id: 'professional', name: 'Professional', color: '#8B5CF6' }
  ];

  return (
    <div className="template-selector">
      <h3>Choose Template</h3>
      <div className="template-options">
        {templates.map(template => (
          <div
            key={template.id}
            className={`template-option ${selectedTemplate === template.id ? 'selected' : ''}`}
            onClick={() => onTemplateChange(template.id)}
          >
            <div 
              className="template-preview"
              style={{ backgroundColor: template.color }}
            ></div>
            <span>{template.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;