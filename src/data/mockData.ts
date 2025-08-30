export const avatars = [
  'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500350669_523f8b70.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500352795_78dcc05c.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500354550_a7f8c535.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500356295_0669a639.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500359023_ae91334c.webp',
  'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500360787_f66259c9.webp'
];

export const teamMembers = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@company.com', role: 'UI/UX Designer', avatar: avatars[0], hourlyRate: 75 },
  { id: '2', name: 'Mike Johnson', email: 'mike@company.com', role: 'Backend Developer', avatar: avatars[1], hourlyRate: 85 },
  { id: '3', name: 'Alex Rivera', email: 'alex@company.com', role: 'QA Engineer', avatar: avatars[2], hourlyRate: 65 },
  { id: '4', name: 'Emma Davis', email: 'emma@company.com', role: 'Database Admin', avatar: avatars[3], hourlyRate: 80 },
  { id: '5', name: 'James Wilson', email: 'james@company.com', role: 'Frontend Developer', avatar: avatars[4], hourlyRate: 75 },
  { id: '6', name: 'Lisa Park', email: 'lisa@company.com', role: 'Product Manager', avatar: avatars[5], hourlyRate: 90 }
];

export const projectTemplates = [
  {
    id: 'template-1',
    name: 'Web Development Project',
    description: 'Standard web development project template',
    defaultTasks: [
      { title: 'Requirements Analysis', status: 'todo', priority: 'high' },
      { title: 'UI/UX Design', status: 'todo', priority: 'high' },
      { title: 'Frontend Development', status: 'todo', priority: 'medium' },
      { title: 'Backend Development', status: 'todo', priority: 'medium' },
      { title: 'Testing & QA', status: 'todo', priority: 'high' },
      { title: 'Deployment', status: 'todo', priority: 'critical' }
    ]
  },
  {
    id: 'template-2',
    name: 'Mobile App Project',
    description: 'Mobile application development template',
    defaultTasks: [
      { title: 'Market Research', status: 'todo', priority: 'medium' },
      { title: 'App Design', status: 'todo', priority: 'high' },
      { title: 'Native Development', status: 'todo', priority: 'high' },
      { title: 'API Integration', status: 'todo', priority: 'medium' },
      { title: 'Testing', status: 'todo', priority: 'high' },
      { title: 'App Store Submission', status: 'todo', priority: 'critical' }
    ]
  }
];

export const projects = [
  {
    id: '1',
    name: 'Mobile App Development',
    description: 'Cross-platform mobile application for customer engagement',
    icon: 'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500330621_bbad274c.webp',
    progress: 75,
    totalTasks: 24,
    completedTasks: 18,
    color: '#F59E0B',
    startDate: '2024-01-15',
    endDate: '2024-03-15',
    budget: 150000,
    spent: 112500,
    teamMembers: ['1', '2', '5'],
    finances: {
      capex: [
        { id: 'c1', description: 'Development Tools License', amount: 5000, date: '2024-01-15', category: 'Software' },
        { id: 'c2', description: 'Hardware Equipment', amount: 8000, date: '2024-01-20', category: 'Equipment' }
      ],
      opex: [
        { id: 'o1', description: 'Cloud Hosting', amount: 500, date: '2024-01-15', category: 'Infrastructure', recurring: true },
        { id: 'o2', description: 'Third-party APIs', amount: 300, date: '2024-01-15', category: 'Services', recurring: true }
      ]
    },
    criticalTasks: [
      { id: '1-1', title: 'API Integration', priority: 'critical' as const, dueDate: 'Today' },
      { id: '1-2', title: 'User Authentication', priority: 'high' as const, dueDate: 'Tomorrow' }
    ],
    upcomingTasks: [
      { id: '1-3', title: 'Push Notifications', priority: 'medium' as const, dueDate: 'Jan 25' },
      { id: '1-4', title: 'App Store Submission', priority: 'high' as const, dueDate: 'Jan 30' }
    ]
  },
  {
    id: '2',
    name: 'Website Redesign',
    description: 'Complete overhaul of company website with modern design',
    icon: 'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500333899_f5050d99.webp',
    progress: 60,
    totalTasks: 18,
    completedTasks: 11,
    color: '#8B5CF6',
    startDate: '2024-01-20',
    endDate: '2024-02-28',
    budget: 75000,
    spent: 45000,
    teamMembers: ['1', '5', '6'],
    finances: {
      capex: [
        { id: 'c3', description: 'Design Software License', amount: 2000, date: '2024-01-20', category: 'Software' }
      ],
      opex: [
        { id: 'o3', description: 'CDN Services', amount: 200, date: '2024-01-20', category: 'Infrastructure', recurring: true }
      ]
    },
    criticalTasks: [
      { id: '2-1', title: 'Homepage Layout', priority: 'critical' as const, dueDate: 'Today' }
    ],
    upcomingTasks: [
      { id: '2-2', title: 'Responsive Design', priority: 'high' as const, dueDate: 'Jan 26' },
      { id: '2-3', title: 'SEO Optimization', priority: 'medium' as const, dueDate: 'Jan 28' }
    ]
  }
];

// Add remaining projects data
export const allProjects = [
  ...projects,
  {
    id: '3',
    name: 'Marketing Campaign',
    description: 'Multi-channel marketing campaign for product launch',
    icon: 'https://d64gsuwffb70l.cloudfront.net/68b21138d53894005adfc083_1756500337189_50640278.webp',
    progress: 40,
    totalTasks: 15,
    completedTasks: 6,
    color: '#10B981',
    startDate: '2024-02-01',
    endDate: '2024-04-01',
    budget: 50000,
    spent: 20000,
    teamMembers: ['3', '6'],
    finances: {
      capex: [
        { id: 'c4', description: 'Marketing Tools', amount: 3000, date: '2024-02-01', category: 'Software' }
      ],
      opex: [
        { id: 'o4', description: 'Ad Spend', amount: 2000, date: '2024-02-01', category: 'Marketing', recurring: true }
      ]
    },
    criticalTasks: [
      { id: '3-1', title: 'Content Strategy', priority: 'critical' as const, dueDate: 'Tomorrow' }
    ],
    upcomingTasks: [
      { id: '3-2', title: 'Social Media Posts', priority: 'medium' as const, dueDate: 'Jan 27' },
      { id: '3-3', title: 'Email Campaign', priority: 'high' as const, dueDate: 'Jan 29' }
    ]
  }
];

export const allTasks = [
  {
    id: '1',
    name: 'Mobile App Development',
    startDate: '2024-01-15',
    endDate: '2024-03-15',
    progress: 75,
    project: 'Mobile App',
    color: '#F59E0B'
  },
  {
    id: '2',
    name: 'Website Redesign',
    startDate: '2024-01-20',
    endDate: '2024-02-28',
    progress: 60,
    project: 'Website',
    color: '#8B5CF6'
  },
  {
    id: '3',
    name: 'Marketing Campaign',
    startDate: '2024-02-01',
    endDate: '2024-04-01',
    progress: 40,
    project: 'Marketing',
    color: '#10B981'
  }
];

export const kanbanTasks = [
  {
    id: 'task-1',
    title: 'Design user interface mockups',
    description: 'Create wireframes and high-fidelity designs for the main app screens',
    priority: 'high' as const,
    assignee: { name: 'Sarah Chen', avatar: avatars[0] },
    dueDate: 'Jan 25',
    labels: ['Design', 'UI/UX'],
    status: 'inprogress'
  },
  {
    id: 'task-2',
    title: 'Implement user authentication',
    description: 'Set up login/signup functionality with OAuth integration',
    priority: 'critical' as const,
    assignee: { name: 'Mike Johnson', avatar: avatars[1] },
    dueDate: 'Jan 23',
    labels: ['Backend', 'Security'],
    status: 'todo'
  },
  {
    id: 'task-3',
    title: 'API endpoint testing',
    description: 'Test all REST API endpoints for proper functionality',
    priority: 'medium' as const,
    assignee: { name: 'Alex Rivera', avatar: avatars[2] },
    dueDate: 'Jan 26',
    labels: ['Testing', 'Backend'],
    status: 'review'
  },
  {
    id: 'task-4',
    title: 'Database optimization',
    description: 'Optimize database queries for better performance',
    priority: 'low' as const,
    assignee: { name: 'Emma Davis', avatar: avatars[3] },
    dueDate: 'Jan 30',
    labels: ['Database', 'Performance'],
    status: 'done'
  }
];