import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Clock, Users, DollarSign } from 'lucide-react';

interface AnalyticsProps {
  project: any;
}

const ProjectAnalytics: React.FC<AnalyticsProps> = ({ project }) => {
  const completionRate = Math.round((project.completedTasks / project.totalTasks) * 100);
  const budgetUsed = Math.round((project.spent / project.budget) * 100);
  const daysRemaining = Math.ceil((new Date(project.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  
  const metrics = [
    {
      title: 'Task Completion Rate',
      value: `${completionRate}%`,
      change: '+12%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      title: 'Budget Utilization',
      value: `${budgetUsed}%`,
      change: '+5%',
      trend: 'up',
      icon: DollarSign,
      color: budgetUsed > 80 ? 'text-red-600' : 'text-blue-600'
    },
    {
      title: 'Days Remaining',
      value: daysRemaining,
      change: '-2 days',
      trend: 'down',
      icon: Clock,
      color: daysRemaining < 30 ? 'text-orange-600' : 'text-green-600'
    },
    {
      title: 'Team Efficiency',
      value: '87%',
      change: '+3%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{metric.title}</p>
                  <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {metric.trend === 'up' ? (
                      <TrendingUp className="w-3 h-3 text-green-500" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-red-500" />
                    )}
                    <span className={`text-xs ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
                <metric.icon className={`w-8 h-8 ${metric.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Task Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Completed</span>
                  <span className="text-sm font-medium">{project.completedTasks}</span>
                </div>
                <Progress value={completionRate} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">In Progress</span>
                  <span className="text-sm font-medium">{Math.floor(project.totalTasks * 0.3)}</span>
                </div>
                <Progress value={30} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Pending</span>
                  <span className="text-sm font-medium">{project.totalTasks - project.completedTasks - Math.floor(project.totalTasks * 0.3)}</span>
                </div>
                <Progress value={100 - completionRate - 30} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Schedule Risk</span>
                <Badge variant={daysRemaining < 30 ? 'destructive' : 'secondary'}>
                  {daysRemaining < 30 ? 'High' : 'Low'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Budget Risk</span>
                <Badge variant={budgetUsed > 80 ? 'destructive' : 'secondary'}>
                  {budgetUsed > 80 ? 'High' : 'Low'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Quality Risk</span>
                <Badge variant="secondary">Low</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Resource Risk</span>
                <Badge variant="secondary">Medium</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProjectAnalytics;