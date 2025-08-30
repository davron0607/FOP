import React, { useState } from 'react';
import TaskCard from './TaskCard';

interface Task {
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
}

interface KanbanColumnProps {
  title: string;
  tasks: Task[];
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: () => void;
  columnId: string;
  isDraggedOver: boolean;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  tasks,
  onDrop,
  onDragOver,
  onDragStart,
  onDragEnd,
  columnId,
  isDraggedOver
}) => {
  const [dragOver, setDragOver] = useState(false);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOver(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    onDragOver(e);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    onDrop(e, columnId);
  };

  const columnColors = {
    'To Do': 'border-gray-300 bg-gray-50',
    'In Progress': 'border-blue-300 bg-blue-50',
    'Review': 'border-yellow-300 bg-yellow-50',
    'Done': 'border-green-300 bg-green-50'
  };

  return (
    <div 
      className={`rounded-lg p-4 min-h-96 flex-1 min-w-80 transition-all duration-200 ${
        columnColors[title as keyof typeof columnColors] || 'border-gray-300 bg-gray-50'
      } ${dragOver ? 'ring-2 ring-blue-400 ring-opacity-50 scale-105' : ''}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
          {title}
          <span className="w-2 h-2 rounded-full bg-current opacity-50"></span>
        </h3>
        <span className="bg-white text-gray-600 px-2 py-1 rounded-full text-sm font-medium shadow-sm">
          {tasks.length}
        </span>
      </div>
      
      <div className="space-y-3 min-h-80">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            {...task}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
          />
        ))}
        {dragOver && (
          <div className="border-2 border-dashed border-blue-400 rounded-lg p-4 bg-blue-50 text-center text-blue-600">
            Drop task here
          </div>
        )}
      </div>
      
      <button className="w-full mt-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-400 hover:text-gray-600 hover:bg-white transition-all duration-200 font-medium">
        + Add Task
      </button>
    </div>
  );
};

export default KanbanColumn;