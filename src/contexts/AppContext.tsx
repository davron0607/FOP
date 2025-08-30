import React, { createContext, useContext, useState } from 'react';
import { allProjects } from '@/data/mockData';

interface AppContextType {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  projects: any[];
  selectedProject: any | null;
  setSelectedProject: (project: any) => void;
  addProject: (project: any) => void;
  updateProject: (project: any) => void;
  deleteProject: (projectId: string) => void;
  currentView: 'dashboard' | 'project' | 'kanban' | 'gantt' | 'team' | 'finances' | 'time';
  setCurrentView: (view: string) => void;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export const useAppContext = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [projects, setProjects] = useState(allProjects);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [currentView, setCurrentView] = useState<string>('dashboard');

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const addProject = (project: any) => {
    setProjects(prev => [...prev, { ...project, id: Date.now().toString() }]);
  };

  const updateProject = (updatedProject: any) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
    if (selectedProject?.id === updatedProject.id) {
      setSelectedProject(updatedProject);
    }
  };

  const deleteProject = (projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
    if (selectedProject?.id === projectId) {
      setSelectedProject(null);
      setCurrentView('dashboard');
    }
  };

  return (
    <AppContext.Provider
      value={{
        sidebarOpen,
        toggleSidebar,
        projects,
        selectedProject,
        setSelectedProject,
        addProject,
        updateProject,
        deleteProject,
        currentView,
        setCurrentView,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};