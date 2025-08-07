import React, { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Upload,
  FileText,
  Image,
  File,
  Download,
  Eye,
  Edit,
  Trash2,
  Share2,
  Lock,
  Unlock,
  Calendar,
  User,
  Tag,
  MoreVertical,
  Folder,
  FolderOpen
} from 'lucide-react';

export const DocumentManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const documents = [
    {
      id: 'DOC-001',
      name: 'Johnson vs Tech Corp - Contract.pdf',
      type: 'pdf',
      size: '2.4 MB',
      caseId: 'CASE-2024-001',
      caseName: 'Johnson vs. Tech Corp',
      uploadedBy: 'John Anderson',
      uploadDate: '2024-01-10',
      lastModified: '2024-01-12',
      tags: ['Contract', 'Corporate', 'Legal'],
      isEncrypted: true,
      version: '1.2',
      status: 'approved'
    },
    {
      id: 'DOC-002',
      name: 'Estate Planning Documents.docx',
      type: 'docx',
      size: '1.8 MB',
      caseId: 'CASE-2024-002',
      caseName: 'Estate Planning - Williams',
      uploadedBy: 'Emily Davis',
      uploadDate: '2024-01-08',
      lastModified: '2024-01-08',
      tags: ['Estate', 'Will', 'Planning'],
      isEncrypted: true,
      version: '1.0',
      status: 'draft'
    },
    {
      id: 'DOC-003',
      name: 'Divorce Settlement Agreement.pdf',
      type: 'pdf',
      size: '3.1 MB',
      caseId: 'CASE-2024-003',
      caseName: 'Smith Divorce Settlement',
      uploadedBy: 'Michael Brown',
      uploadDate: '2023-12-15',
      lastModified: '2023-12-20',
      tags: ['Divorce', 'Settlement', 'Family Law'],
      isEncrypted: false,
      version: '2.1',
      status: 'signed'
    },
    {
      id: 'DOC-004',
      name: 'Patent Application Form.pdf',
      type: 'pdf',
      size: '4.2 MB',
      caseId: 'CASE-2024-004',
      caseName: 'IP Patent Filing - TechStart',
      uploadedBy: 'John Anderson',
      uploadDate: '2024-01-12',
      lastModified: '2024-01-12',
      tags: ['Patent', 'IP', 'Application'],
      isEncrypted: true,
      version: '1.0',
      status: 'pending'
    },
    {
      id: 'DOC-005',
      name: 'Client Meeting Notes.docx',
      type: 'docx',
      size: '0.5 MB',
      caseId: 'CASE-2024-001',
      caseName: 'Johnson vs. Tech Corp',
      uploadedBy: 'Sarah Wilson',
      uploadDate: '2024-01-11',
      lastModified: '2024-01-11',
      tags: ['Notes', 'Meeting', 'Client'],
      isEncrypted: false,
      version: '1.0',
      status: 'draft'
    },
    {
      id: 'DOC-006',
      name: 'Evidence Photos.zip',
      type: 'zip',
      size: '15.7 MB',
      caseId: 'CASE-2024-001',
      caseName: 'Johnson vs. Tech Corp',
      uploadedBy: 'John Anderson',
      uploadDate: '2024-01-09',
      lastModified: '2024-01-09',
      tags: ['Evidence', 'Photos', 'Litigation'],
      isEncrypted: true,
      version: '1.0',
      status: 'approved'
    }
  ];

  const folders = [
    { name: 'Active Cases', count: 24, color: 'blue' },
    { name: 'Completed Cases', count: 142, color: 'emerald' },
    { name: 'Templates', count: 18, color: 'purple' },
    { name: 'Client Documents', count: 67, color: 'amber' },
    { name: 'Legal Research', count: 35, color: 'indigo' }
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-8 h-8 text-red-500" />;
      case 'docx': return <FileText className="w-8 h-8 text-blue-500" />;
      case 'xlsx': return <FileText className="w-8 h-8 text-green-500" />;
      case 'zip': return <File className="w-8 h-8 text-purple-500" />;
      case 'jpg':
      case 'png': return <Image className="w-8 h-8 text-pink-500" />;
      default: return <File className="w-8 h-8 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-emerald-100 text-emerald-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      case 'draft': return 'bg-blue-100 text-blue-700';
      case 'signed': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="all">All Types</option>
            <option value="pdf">PDF</option>
            <option value="docx">Word</option>
            <option value="xlsx">Excel</option>
            <option value="images">Images</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Upload className="w-4 h-4" />
            <span>Upload</span>
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="w-4 h-4" />
            <span>New Folder</span>
          </button>
        </div>
      </div>

      {/* Storage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Documents</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">1,247</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-blue-600 mt-2">+12% this month</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Storage Used</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">2.4 GB</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <Folder className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <p className="text-sm text-emerald-600 mt-2">of 10 GB limit</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Encrypted</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">892</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-purple-600 mt-2">71% of total</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Shared</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">156</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Share2 className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          <p className="text-sm text-amber-600 mt-2">12% of total</p>
        </div>
      </div>

      {/* Folders */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Access Folders</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {folders.map((folder, index) => (
            <button key={index} className={`p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-${folder.color}-300 hover:bg-${folder.color}-50 transition-all duration-200 group`}>
              <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center ${
                folder.color === 'blue' ? 'bg-blue-100 group-hover:bg-blue-200' :
                folder.color === 'emerald' ? 'bg-emerald-100 group-hover:bg-emerald-200' :
                folder.color === 'purple' ? 'bg-purple-100 group-hover:bg-purple-200' :
                folder.color === 'amber' ? 'bg-amber-100 group-hover:bg-amber-200' : 'bg-indigo-100 group-hover:bg-indigo-200'
              }`}>
                <FolderOpen className={`w-6 h-6 ${
                  folder.color === 'blue' ? 'text-blue-600' :
                  folder.color === 'emerald' ? 'text-emerald-600' :
                  folder.color === 'purple' ? 'text-purple-600' :
                  folder.color === 'amber' ? 'text-amber-600' : 'text-indigo-600'
                }`} />
              </div>
              <div className="text-sm font-medium text-gray-900 mb-1">{folder.name}</div>
              <div className="text-xs text-gray-500">{folder.count} files</div>
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Recent Documents</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                </div>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <div className="w-4 h-4 flex flex-col space-y-1">
                  <div className="h-0.5 bg-current rounded"></div>
                  <div className="h-0.5 bg-current rounded"></div>
                  <div className="h-0.5 bg-current rounded"></div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {documents.map((doc) => (
                <div key={doc.id} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200 group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {getFileIcon(doc.type)}
                      <div className="flex items-center space-x-1">
                        {doc.isEncrypted ? (
                          <Lock className="w-3 h-3 text-green-500" />
                        ) : (
                          <Unlock className="w-3 h-3 text-gray-400" />
                        )}
                      </div>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 transition-opacity">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <h4 className="font-medium text-gray-900 text-sm mb-2 truncate" title={doc.name}>
                    {doc.name}
                  </h4>
                  
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Size: {doc.size}</span>
                      <span className={`px-2 py-1 rounded-full font-medium ${getStatusColor(doc.status)}`}>
                        {doc.status}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      Case: {doc.caseName}
                    </div>
                    <div className="text-xs text-gray-500">
                      Modified: {doc.lastModified}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {doc.tags.slice(0, 2).map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                    {doc.tags.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{doc.tags.length - 2}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-1">
                    <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium transition-colors">
                      <Eye className="w-3 h-3 inline mr-1" />
                      View
                    </button>
                    <button className="bg-gray-50 hover:bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs transition-colors">
                      <Download className="w-3 h-3" />
                    </button>
                    <button className="bg-gray-50 hover:bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs transition-colors">
                      <Share2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors group">
                  <div className="flex items-center space-x-4">
                    {getFileIcon(doc.type)}
                    <div>
                      <h4 className="font-medium text-gray-900">{doc.name}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{doc.size}</span>
                        <span>{doc.caseName}</span>
                        <span>Modified {doc.lastModified}</span>
                        <div className="flex items-center space-x-1">
                          {doc.isEncrypted ? (
                            <Lock className="w-3 h-3 text-green-500" />
                          ) : (
                            <Unlock className="w-3 h-3 text-gray-400" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(doc.status)}`}>
                      {doc.status}
                    </span>
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};