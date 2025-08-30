import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Play, Pause, Square, Clock } from 'lucide-react';
import { teamMembers } from '@/data/mockData';

interface TimeEntry {
  id: string;
  memberId: string;
  taskTitle: string;
  startTime: string;
  endTime?: string;
  duration: number;
  date: string;
}

interface TimeTrackingProps {
  projectTeamIds: string[];
}

export default function TimeTracking({ projectTeamIds }: TimeTrackingProps) {
  const [activeTimer, setActiveTimer] = useState<string | null>(null);
  const [currentTask, setCurrentTask] = useState('');
  
  const projectTeam = teamMembers.filter(member => projectTeamIds.includes(member.id));
  
  const mockTimeEntries: TimeEntry[] = [
    {
      id: '1',
      memberId: '1',
      taskTitle: 'UI Design Review',
      startTime: '09:00',
      endTime: '11:30',
      duration: 2.5,
      date: '2024-01-23'
    },
    {
      id: '2',
      memberId: '2',
      taskTitle: 'API Development',
      startTime: '10:00',
      endTime: '13:00',
      duration: 3,
      date: '2024-01-23'
    }
  ];

  const totalHoursToday = mockTimeEntries.reduce((sum, entry) => sum + entry.duration, 0);
  const totalCostToday = mockTimeEntries.reduce((sum, entry) => {
    const member = teamMembers.find(m => m.id === entry.memberId);
    return sum + (entry.duration * (member?.hourlyRate || 0));
  }, 0);

  const handleStartTimer = (memberId: string) => {
    setActiveTimer(memberId);
  };

  const handleStopTimer = () => {
    setActiveTimer(null);
    setCurrentTask('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hours Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHoursToday}h</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cost Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalCostToday}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Timers</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeTimer ? 1 : 0}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Time Tracking</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projectTeam.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {activeTimer === member.id && (
                    <Input
                      placeholder="Current task..."
                      value={currentTask}
                      onChange={(e) => setCurrentTask(e.target.value)}
                      className="w-48"
                    />
                  )}
                  
                  {activeTimer === member.id ? (
                    <Button size="sm" variant="destructive" onClick={handleStopTimer}>
                      <Square className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button size="sm" onClick={() => handleStartTimer(member.id)}>
                      <Play className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}