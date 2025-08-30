# Project Management SaaS Application

A comprehensive project management platform built with React, TypeScript, and Tailwind CSS featuring advanced Kanban boards, Gantt charts, financial tracking, team management, and admin capabilities.

## Features

### Core Project Management
- **Dashboard Overview**: Real-time project statistics and metrics
- **Project Creation & Management**: Full CRUD operations for projects
- **Advanced Kanban Boards**: Drag-and-drop task management with visual feedback
- **Gantt Charts**: Timeline visualization for project planning
- **Task Management**: Complete task lifecycle management

### Advanced Features
- **Financial Tracking**: CAPEX/OPEX budget management and expense tracking
- **Team Management**: User roles, permissions, and collaboration tools
- **Time Tracking**: Work hours logging and productivity analytics
- **Project Analytics**: Comprehensive reporting and insights
- **File Attachments**: Document management with drag-and-drop upload
- **Admin Panel**: System configuration and integration management

### Integration Capabilities
- **Jira Integration**: Connect with Atlassian Jira for issue tracking
- **Notion Integration**: Sync with Notion for documentation management
- **API Configuration**: Secure API key management for external services

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Shadcn/ui components
- **State Management**: React Context API
- **Icons**: Lucide React
- **Drag & Drop**: React DnD (HTML5 Backend)
- **Charts**: Recharts for analytics visualization

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project-management-saas
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

1. Build the application:
```bash
npm run build
```

2. Preview the production build:
```bash
npm run preview
```

## Deployment

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts to deploy

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Other Platforms
The application can be deployed to any static hosting service:
- AWS S3 + CloudFront
- GitHub Pages
- Firebase Hosting
- DigitalOcean App Platform

## Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# Optional: Analytics tracking
VITE_ANALYTICS_ID=your-analytics-id

# Optional: Error tracking
VITE_SENTRY_DSN=your-sentry-dsn
```

### Integration Setup
1. Navigate to Admin Panel in the application
2. Configure Jira integration:
   - Enter your Jira base URL
   - Add API token
   - Specify project key
3. Configure Notion integration:
   - Add Notion API key
   - Test connection

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── AdminPanel.tsx  # Admin configuration
│   ├── KanbanBoard.tsx # Drag-and-drop Kanban
│   ├── GanttChart.tsx  # Timeline visualization
│   └── ...
├── contexts/           # React Context providers
├── data/              # Mock data and types
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
└── pages/             # Page components
```

## Usage Guide

### Creating Projects
1. Click "New Project" on the dashboard
2. Fill in project details (name, description, dates, budget)
3. Assign team members
4. Set project goals and milestones

### Managing Tasks
1. Navigate to a project's Kanban board
2. Create tasks using the "Add Task" button
3. Drag tasks between columns (To Do, In Progress, Done)
4. Edit task details by clicking on task cards

### Financial Tracking
1. Go to the Finances tab in any project
2. Add CAPEX and OPEX expenses
3. Track budget vs. actual spending
4. Generate financial reports

### Team Collaboration
1. Use the Team tab to manage project members
2. Assign roles and permissions
3. Track team member workload and availability

### Admin Configuration
1. Access Admin Panel from the dashboard
2. Configure external integrations (Jira, Notion)
3. Manage user accounts and permissions
4. Monitor system health and usage

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

## Roadmap

- [ ] Real-time collaboration features
- [ ] Mobile app development
- [ ] Advanced reporting and analytics
- [ ] API for third-party integrations
- [ ] SSO authentication
- [ ] Multi-language support