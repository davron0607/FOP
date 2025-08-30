import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import ProjectPanel from './ProjectPanel';
import GanttChart from './GanttChart';
import KanbanBoard from './KanbanBoard';
import StatsCard from './StatsCard';
import FinancialPanel from './FinancialPanel';
import TeamManagement from './TeamManagement';
import TimeTracking from './TimeTracking';
import NotificationSystem from './NotificationSystem';
import ProjectForm from './ProjectForm';
import ProjectAnalytics from './ProjectAnalytics';
import FileAttachments from './FileAttachments';
import { AdminPanel } from './AdminPanel';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { allTasks, kanbanTasks } from '../data/mockData';
import { Plus, ArrowLeft, Settings, Trash2, Shield } from 'lucide-react';

const AppLayout: React.FC = () => {
  const { 
    projects, 
    selectedProject, 
    setSelectedProject, 
    currentView, 
    setCurrentView,
    addProject,
    updateProject,
    deleteProject
  } = useAppContext();
  
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);

  const handleProjectClick = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    setSelectedProject(project);
    setCurrentView('project');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedProject(null);
  };

  const handleCreateProject = () => {
    setEditingProject(null);
    setShowProjectForm(true);
  };

  const handleEditProject = () => {
    setEditingProject(selectedProject);
    setShowProjectForm(true);
  };

  const handleDeleteProject = () => {
    if (selectedProject && confirm('Are you sure you want to delete this project?')) {
      deleteProject(selectedProject.id);
    }
  };

  const handleProjectSubmit = (projectData: any) => {
    if (editingProject) {
      updateProject(projectData);
    } else {
      addProject(projectData);
    }
  };

  // Admin Panel View
  if (currentView === 'admin') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={handleBackToDashboard}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>
        <div className="p-6">
          <AdminPanel />
        </div>
      </div>
    );
  }

  // Project Detail View
  if (currentView === 'project' && selectedProject) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={handleBackToDashboard}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
              <div className="flex items-center gap-3">
                <img src={selectedProject.icon} alt={selectedProject.name} className="w-8 h-8 rounded-lg" />
                <h1 className="text-2xl font-bold text-gray-900">{selectedProject.name}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleEditProject}>
                <Settings className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button variant="destructive" onClick={handleDeleteProject}>
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <Tabs defaultValue="kanban" className="w-full">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="kanban">Kanban</TabsTrigger>
              <TabsTrigger value="gantt">Gantt Chart</TabsTrigger>
              <TabsTrigger value="finances">Finances</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="time">Time Tracking</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="files">Files</TabsTrigger>
            </TabsList>
            
            <TabsContent value="kanban" className="mt-6">
              <KanbanBoard projectId={selectedProject.id} tasks={kanbanTasks} />
            </TabsContent>
            
            <TabsContent value="gantt" className="mt-6">
              <GanttChart 
                tasks={[{
                  id: selectedProject.id,
                  name: selectedProject.name,
                  startDate: selectedProject.startDate,
                  endDate: selectedProject.endDate,
                  progress: selectedProject.progress,
                  project: selectedProject.name,
                  color: selectedProject.color
                }]}
                title={`${selectedProject.name} Timeline`}
                showProjects={false}
              />
            </TabsContent>
            
            <TabsContent value="finances" className="mt-6">
              <FinancialPanel 
                finances={selectedProject.finances}
                budget={selectedProject.budget}
                spent={selectedProject.spent}
              />
            </TabsContent>
            
            <TabsContent value="team" className="mt-6">
              <TeamManagement projectTeamIds={selectedProject.teamMembers || []} />
            </TabsContent>
            
            
            <TabsContent value="time" className="mt-6">
              <TimeTracking projectTeamIds={selectedProject.teamMembers || []} />
            </TabsContent>
            
            <TabsContent value="analytics" className="mt-6">
              <ProjectAnalytics project={selectedProject} />
            </TabsContent>
            
            <TabsContent value="files" className="mt-6">
              <FileAttachments />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  }
  // Dashboard View
  const totalProjects = projects.length;
  const totalTasks = projects.reduce((sum, p) => sum + p.totalTasks, 0);
  const completedTasks = projects.reduce((sum, p) => sum + p.completedTasks, 0);
  const criticalTasks = projects.reduce((sum, p) => sum + p.criticalTasks.length, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Project Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage all your projects in one place</p>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              onClick={() => setCurrentView('admin')}
              className="flex items-center gap-2"
            >
              <Shield className="w-4 h-4" />
              Admin Panel
            </Button>
            <Button onClick={handleCreateProject}>
              <Plus className="w-4 h-4 mr-1" />
              New Project
            </Button>
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
              PM
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Total Projects"
                value={totalProjects}
                change="+2 this month"
                changeType="positive"
                icon={<div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">📊</div>}
              />
              <StatsCard
                title="Total Tasks"
                value={totalTasks}
                change="+15 this week"
                changeType="positive"
                icon={<div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">✅</div>}
              />
              <StatsCard
                title="Completed"
                value={`${Math.round((completedTasks / totalTasks) * 100)}%`}
                change={`${completedTasks}/${totalTasks} tasks`}
                changeType="neutral"
                icon={<div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">🎯</div>}
              />
              <StatsCard
                title="Critical Tasks"
                value={criticalTasks}
                change="Needs attention"
                changeType="negative"
                icon={<div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">⚠️</div>}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {projects.map((project) => (
                <ProjectPanel
                  key={project.id}
                  {...project}
                  onClick={handleProjectClick}
                />
              ))}
            </div>

            <GanttChart 
              tasks={allTasks} 
              title="Master Project Timeline" 
              showProjects={true}
            />
          </div>

          <div className="lg:col-span-1">
            <NotificationSystem />
          </div>
        </div>
      </div>

      <ProjectForm
        open={showProjectForm}
        onOpenChange={setShowProjectForm}
        onSubmit={handleProjectSubmit}
        project={editingProject}
      />
    </div>
  );
};

export default AppLayout;