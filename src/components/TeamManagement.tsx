import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Mail, Clock } from 'lucide-react';
import { teamMembers } from '@/data/mockData';

interface TeamManagementProps {
  projectTeamIds: string[];
  onAddMember?: (memberId: string) => void;
  onRemoveMember?: (memberId: string) => void;
}

export default function TeamManagement({ projectTeamIds, onAddMember, onRemoveMember }: TeamManagementProps) {
  const projectTeam = teamMembers.filter(member => projectTeamIds.includes(member.id));
  const availableMembers = teamMembers.filter(member => !projectTeamIds.includes(member.id));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-lg">Project Team</CardTitle>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add Member
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projectTeam.map((member) => (
              <div key={member.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                <Avatar>
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{member.name}</p>
                  <p className="text-xs text-muted-foreground">{member.role}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Mail className="h-3 w-3" />
                    <span className="text-xs truncate">{member.email}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span className="text-xs">${member.hourlyRate}/hr</span>
                  </div>
                  <Badge variant="outline" className="mt-1">Active</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {availableMembers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Available Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableMembers.slice(0, 4).map((member) => (
                <div key={member.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Avatar>
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => onAddMember?.(member.id)}>
                    Add
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}