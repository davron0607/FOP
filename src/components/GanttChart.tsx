import React from 'react';

interface GanttTask {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  progress: number;
  project?: string;
  color?: string;
}

interface GanttChartProps {
  tasks: GanttTask[];
  title?: string;
  showProjects?: boolean;
}

const GanttChart: React.FC<GanttChartProps> = ({ 
  tasks, 
  title = "Project Timeline", 
  showProjects = false 
}) => {
  const getDateRange = () => {
    const dates = tasks.flatMap(task => [new Date(task.startDate), new Date(task.endDate)]);
    const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
    const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));
    return { minDate, maxDate };
  };

  const { minDate, maxDate } = getDateRange();
  const totalDays = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));

  const getTaskPosition = (task: GanttTask) => {
    const startDays = Math.ceil((new Date(task.startDate).getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));
    const duration = Math.ceil((new Date(task.endDate).getTime() - new Date(task.startDate).getTime()) / (1000 * 60 * 60 * 24));
    
    return {
      left: `${(startDays / totalDays) * 100}%`,
      width: `${(duration / totalDays) * 100}%`
    };
  };

  const generateMonthHeaders = () => {
    const months = [];
    const current = new Date(minDate);
    
    while (current <= maxDate) {
      months.push({
        name: current.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        date: new Date(current)
      });
      current.setMonth(current.getMonth() + 1);
    }
    
    return months;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">{title}</h3>
      
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Timeline Header */}
          <div className="flex border-b border-gray-200 pb-2 mb-4">
            <div className="w-64 flex-shrink-0"></div>
            <div className="flex-1 flex">
              {generateMonthHeaders().map((month, index) => (
                <div key={index} className="flex-1 text-center text-sm font-medium text-gray-600">
                  {month.name}
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center">
                <div className="w-64 flex-shrink-0 pr-4">
                  <div className="text-sm font-medium text-gray-900">{task.name}</div>
                  {showProjects && task.project && (
                    <div className="text-xs text-gray-500">{task.project}</div>
                  )}
                </div>
                <div className="flex-1 relative h-8">
                  <div className="absolute inset-y-0 bg-gray-100 rounded w-full"></div>
                  <div
                    className="absolute inset-y-1 rounded"
                    style={{
                      ...getTaskPosition(task),
                      backgroundColor: task.color || '#3B82F6'
                    }}
                  >
                    <div
                      className="h-full bg-blue-600 rounded opacity-80"
                      style={{ width: `${task.progress}%` }}
                    ></div>
                  </div>
                  <div
                    className="absolute inset-y-0 flex items-center px-2 text-xs font-medium text-white"
                    style={getTaskPosition(task)}
                  >
                    {task.progress}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GanttChart;