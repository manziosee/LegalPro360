import React, { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Calendar,
  User,
  FileText,
  Clock,
  AlertCircle,
  CheckCircle2,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

export const CaseManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const cases = [
    {
      id: 'CASE-2024-001',
      title: 'Johnson vs. Tech Corp',
      type: 'Corporate Litigation',
      client: 'Michael Johnson',
      lawyer: 'John Anderson',
      status: 'active',
      priority: 'high',
      createdDate: '2024-01-10',
      nextDeadline: '2024-01-15',
      progress: 65,
      documents: 12,
      notes: 8
    },
    {
      id: 'CASE-2024-002',
      title: 'Estate Planning - Williams Family',
      type: 'Estate Planning',
      client: 'Sarah Williams',
      lawyer: 'Emily Davis',
      status: 'in-progress',
      priority: 'medium',
      createdDate: '2024-01-08',
      nextDeadline: '2024-01-22',
      progress: 40,
      documents: 6,
      notes: 4
    },
    {
      id: 'CASE-2024-003',
      title: 'Smith Divorce Settlement',
      type: 'Family Law',
      client: 'Robert Smith',
      lawyer: 'Michael Brown',
      status: 'completed',
      priority: 'low',
      createdDate: '2023-12-15',
      nextDeadline: null,
      progress: 100,
      documents: 18,
      notes: 15
    },
    {
      id: 'CASE-2024-004',
      title: 'IP Patent Filing - TechStart',
      type: 'Intellectual Property',
      client: 'TechStart Inc.',
      lawyer: 'John Anderson',
      status: 'active',
      priority: 'high',
      createdDate: '2024-01-12',
      nextDeadline: '2024-01-25',
      progress: 25,
      documents: 4,
      notes: 2
    }
  ];

  const caseTypes = ['All Types', 'Corporate Litigation', 'Estate Planning', 'Family Law', 'Intellectual Property', 'Criminal Defense', 'Real Estate'];
  const statusOptions = ['all', 'active', 'in-progress', 'completed', 'on-hold'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-100 text-emerald-700';
      case 'in-progress': return 'bg-blue-100 text-blue-700';
      case 'completed': return 'bg-gray-100 text-gray-700';
      case 'on-hold': return 'bg-amber-100 text-amber-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-amber-100 text-amber-700';
      case 'low': return 'bg-emerald-100 text-emerald-700';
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
              placeholder="Search cases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            {statusOptions.map(status => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
              </option>
            ))}
          </select>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>New Case</span>
        </button>
      </div>

      {/* Cases Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {cases.map((caseItem) => (
          <div key={caseItem.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{caseItem.title}</h3>
                <p className="text-sm text-gray-500">{caseItem.id}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(caseItem.status)}`}>
                  {caseItem.status.replace('-', ' ')}
                </span>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Type:</span>
                <span className="font-medium text-gray-900">{caseItem.type}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Client:</span>
                <span className="font-medium text-gray-900">{caseItem.client}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Lawyer:</span>
                <span className="font-medium text-gray-900">{caseItem.lawyer}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Priority:</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(caseItem.priority)}`}>
                  {caseItem.priority}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium text-gray-900">{caseItem.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${caseItem.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
              <div className="flex items-center space-x-1">
                <FileText className="w-4 h-4" />
                <span>{caseItem.documents} docs</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{caseItem.notes} notes</span>
              </div>
              {caseItem.nextDeadline && (
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{caseItem.nextDeadline}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>View</span>
              </button>
              <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1">
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Case Statistics */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Case Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-xl">
            <div className="text-2xl font-bold text-blue-600">24</div>
            <div className="text-sm text-blue-700">Active Cases</div>
          </div>
          <div className="text-center p-4 bg-emerald-50 rounded-xl">
            <div className="text-2xl font-bold text-emerald-600">18</div>
            <div className="text-sm text-emerald-700">In Progress</div>
          </div>
          <div className="text-center p-4 bg-amber-50 rounded-xl">
            <div className="text-2xl font-bold text-amber-600">6</div>
            <div className="text-sm text-amber-700">On Hold</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-2xl font-bold text-gray-600">142</div>
            <div className="text-sm text-gray-700">Completed</div>
          </div>
        </div>
      </div>
    </div>
  );
};