import React from 'react';

interface Task {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  dueDate?: string;
}

interface ProjectPanelProps {
  id: string;
  name: string;
  icon: string;
  progress: number;
  totalTasks: number;
  completedTasks: number;
  criticalTasks: Task[];
  upcomingTasks: Task[];
  color: string;
  onClick: (projectId: string) => void;
}

const ProjectPanel: React.FC<ProjectPanelProps> = ({
  id,
  name,
  icon,
  progress,
  totalTasks,
  completedTasks,
  criticalTasks,
  upcomingTasks,
  color,
  onClick
}) => {
  const priorityColors = {
    low: 'text-green-600',
    medium: 'text-yellow-600',
    high: 'text-orange-600',
    critical: 'text-red-600'
  };

  return (
    <div
      onClick={() => onClick(id)}
      className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <img src={icon} alt={name} className="w-12 h-12 rounded-lg" />
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{name}</h3>
            <p className="text-gray-600 text-sm">{completedTasks}/{totalTasks} tasks</p>
          </div>
        </div>
        <div className="relative w-16 h-16">
          <svg className="w-16 h-16 transform -rotate-90">
            <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="none" className="text-gray-200" />
            <circle 
              cx="32" 
              cy="32" 
              r="28" 
              stroke={color} 
              strokeWidth="4" 
              fill="none"
              strokeDasharray={`${2 * Math.PI * 28}`}
              strokeDashoffset={`${2 * Math.PI * 28 * (1 - progress / 100)}`}
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold text-gray-700">{progress}%</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {criticalTasks.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-red-600 mb-2">Critical Tasks</h4>
            {criticalTasks.slice(0, 2).map((task) => (
              <div key={task.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-800 truncate">{task.title}</span>
                <span className={`font-medium ${priorityColors[task.priority]}`}>
                  {task.priority.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        )}

        {upcomingTasks.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-blue-600 mb-2">Upcoming</h4>
            {upcomingTasks.slice(0, 2).map((task) => (
              <div key={task.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-800 truncate">{task.title}</span>
                {task.dueDate && (
                  <span className="text-gray-500 text-xs">{task.dueDate}</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectPanel;