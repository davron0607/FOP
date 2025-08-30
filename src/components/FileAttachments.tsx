import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Upload, File, Download, Trash2, Search } from 'lucide-react';

interface FileAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
}

const mockFiles: FileAttachment[] = [
  {
    id: '1',
    name: 'Project_Requirements.pdf',
    size: '2.4 MB',
    type: 'PDF',
    uploadedBy: 'John Doe',
    uploadedAt: '2024-01-15',
    url: '#'
  },
  {
    id: '2',
    name: 'Design_Mockups.zip',
    size: '15.7 MB',
    type: 'ZIP',
    uploadedBy: 'Jane Smith',
    uploadedAt: '2024-01-14',
    url: '#'
  },
  {
    id: '3',
    name: 'Meeting_Notes.docx',
    size: '1.2 MB',
    type: 'DOCX',
    uploadedBy: 'Mike Johnson',
    uploadedAt: '2024-01-13',
    url: '#'
  }
];

const FileAttachments: React.FC = () => {
  const [files, setFiles] = useState<FileAttachment[]>(mockFiles);
  const [searchTerm, setSearchTerm] = useState('');
  const [dragOver, setDragOver] = useState(false);

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = event.target.files;
    if (uploadedFiles) {
      Array.from(uploadedFiles).forEach((file, index) => {
        const newFile: FileAttachment = {
          id: `new-${Date.now()}-${index}`,
          name: file.name,
          size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
          type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
          uploadedBy: 'Current User',
          uploadedAt: new Date().toISOString().split('T')[0],
          url: URL.createObjectURL(file)
        };
        setFiles(prev => [...prev, newFile]);
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles) {
      Array.from(droppedFiles).forEach((file, index) => {
        const newFile: FileAttachment = {
          id: `dropped-${Date.now()}-${index}`,
          name: file.name,
          size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
          type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
          uploadedBy: 'Current User',
          uploadedAt: new Date().toISOString().split('T')[0],
          url: URL.createObjectURL(file)
        };
        setFiles(prev => [...prev, newFile]);
      });
    }
  };

  const handleDeleteFile = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return '📄';
      case 'zip': case 'rar': return '🗜️';
      case 'docx': case 'doc': return '📝';
      case 'xlsx': case 'xls': return '📊';
      case 'jpg': case 'jpeg': case 'png': case 'gif': return '🖼️';
      default: return '📁';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            type="file"
            multiple
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <Button asChild>
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="w-4 h-4 mr-2" />
              Upload Files
            </label>
          </Button>
        </div>
      </div>

      <Card
        className={`border-2 border-dashed transition-colors ${
          dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <CardContent className="p-8 text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">Drag and drop files here, or click to upload</p>
          <p className="text-sm text-gray-500">Supports all file types, max 100MB per file</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {filteredFiles.map((file) => (
          <Card key={file.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{getFileIcon(file.type)}</div>
                  <div>
                    <h4 className="font-medium text-gray-900">{file.name}</h4>
                    <p className="text-sm text-gray-500">
                      {file.size} • Uploaded by {file.uploadedBy} on {file.uploadedAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{file.type}</Badge>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteFile(file.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredFiles.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <File className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No files found</p>
            <p className="text-sm text-gray-500">Upload some files to get started</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default FileAttachments;