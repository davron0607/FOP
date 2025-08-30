import React, { useState } from 'react';

interface TaskCardProps {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee?: {
    name: string;
    avatar: string;
  };
  dueDate?: string;
  labels?: string[];
  onDragStart?: (e: React.DragEvent, taskId: string) => void;
  onDragEnd?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  id,
  title,
  description,
  priority,
  assignee,
  dueDate,
  labels,
  onDragStart,
  onDragEnd
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    critical: 'bg-red-100 text-red-800 border-red-200'
  };

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    onDragStart?.(e, id);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setIsDragging(false);
    onDragEnd?.();
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-move hover:shadow-md transition-all duration-200 ${
        isDragging ? 'opacity-50 rotate-2 scale-105' : ''
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-900 text-sm leading-tight">{title}</h4>
        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${priorityColors[priority]} flex-shrink-0 ml-2`}>
          {priority}
        </span>
      </div>
      
      {description && (
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>
      )}
      
      {labels && labels.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {labels.slice(0, 3).map((label, index) => (
            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
              {label}
            </span>
          ))}
          {labels.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
              +{labels.length - 3}
            </span>
          )}
        </div>
      )}
      
      <div className="flex justify-between items-center text-xs text-gray-500">
        {dueDate && (
          <span className={`font-medium ${
            new Date(dueDate) < new Date() ? 'text-red-600' : 
            new Date(dueDate) < new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) ? 'text-orange-600' : 
            'text-gray-500'
          }`}>
            Due: {new Date(dueDate).toLocaleDateString()}
          </span>
        )}
        {assignee && (
          <div className="flex items-center gap-1">
            <img 
              src={assignee.avatar} 
              alt={assignee.name} 
              className="w-6 h-6 rounded-full border-2 border-white shadow-sm" 
            />
            <span className="font-medium">{assignee.name.split(' ')[0]}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;