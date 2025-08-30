import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Settings, Link, Users, Shield, Database } from 'lucide-react';

interface IntegrationConfig {
  id: string;
  name: string;
  enabled: boolean;
  apiKey?: string;
  baseUrl?: string;
  projectKey?: string;
}

export const AdminPanel: React.FC = () => {
  const [integrations, setIntegrations] = useState<IntegrationConfig[]>([
    {
      id: 'jira',
      name: 'Jira',
      enabled: false,
      baseUrl: '',
      apiKey: '',
      projectKey: ''
    },
    {
      id: 'notion',
      name: 'Notion',
      enabled: false,
      apiKey: ''
    }
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@company.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@company.com', role: 'Manager', status: 'Active' },
    { id: 3, name: 'Bob Wilson', email: 'bob@company.com', role: 'User', status: 'Inactive' }
  ]);

  const updateIntegration = (id: string, updates: Partial<IntegrationConfig>) => {
    setIntegrations(prev => 
      prev.map(integration => 
        integration.id === id ? { ...integration, ...updates } : integration
      )
    );
  };

  const testConnection = async (integration: IntegrationConfig) => {
    // Placeholder for testing integration connection
    console.log(`Testing ${integration.name} connection...`);
    // In real implementation, this would call the backend to test the connection
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Shield className="h-6 w-6" />
        <h1 className="text-2xl font-bold">Admin Panel</h1>
      </div>

      <Tabs defaultValue="integrations" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link className="h-5 w-5" />
                External Integrations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {integrations.map((integration) => (
                <div key={integration.id} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{integration.name}</h3>
                      <Badge variant={integration.enabled ? "default" : "secondary"}>
                        {integration.enabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                    <Switch
                      checked={integration.enabled}
                      onCheckedChange={(enabled) => updateIntegration(integration.id, { enabled })}
                    />
                  </div>

                  {integration.enabled && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {integration.id === 'jira' && (
                        <>
                          <div>
                            <Label htmlFor={`${integration.id}-url`}>Jira Base URL</Label>
                            <Input
                              id={`${integration.id}-url`}
                              placeholder="https://yourcompany.atlassian.net"
                              value={integration.baseUrl || ''}
                              onChange={(e) => updateIntegration(integration.id, { baseUrl: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label htmlFor={`${integration.id}-project`}>Project Key</Label>
                            <Input
                              id={`${integration.id}-project`}
                              placeholder="PROJ"
                              value={integration.projectKey || ''}
                              onChange={(e) => updateIntegration(integration.id, { projectKey: e.target.value })}
                            />
                          </div>
                        </>
                      )}
                      <div className="md:col-span-2">
                        <Label htmlFor={`${integration.id}-key`}>API Key</Label>
                        <Input
                          id={`${integration.id}-key`}
                          type="password"
                          placeholder="Enter API key..."
                          value={integration.apiKey || ''}
                          onChange={(e) => updateIntegration(integration.id, { apiKey: e.target.value })}
                        />
                      </div>
                      <div className="md:col-span-2 flex gap-2">
                        <Button 
                          variant="outline" 
                          onClick={() => testConnection(integration)}
                        >
                          Test Connection
                        </Button>
                        <Button>Save Configuration</Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{user.role}</Badge>
                      <Badge variant={user.status === 'Active' ? "default" : "secondary"}>
                        {user.status}
                      </Badge>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                System Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company-name">Company Name</Label>
                  <Input id="company-name" placeholder="Your Company" />
                </div>
                <div>
                  <Label htmlFor="timezone">Default Timezone</Label>
                  <Input id="timezone" placeholder="UTC" />
                </div>
                <div>
                  <Label htmlFor="currency">Default Currency</Label>
                  <Input id="currency" placeholder="USD" />
                </div>
                <div>
                  <Label htmlFor="date-format">Date Format</Label>
                  <Input id="date-format" placeholder="MM/DD/YYYY" />
                </div>
              </div>
              <Button>Save Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                System Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Version</p>
                  <p className="text-2xl font-bold">1.0.0</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Database Status</p>
                  <Badge variant="default">Connected</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium">Active Users</p>
                  <p className="text-2xl font-bold">127</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Storage Used</p>
                  <p className="text-2xl font-bold">2.4 GB</p>
                </div>
              </div>
              <div className="pt-4 border-t">
                <Button variant="destructive">Backup Database</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};