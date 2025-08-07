import React, { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Eye,
  Edit,
  MessageSquare,
  FileText,
  DollarSign
} from 'lucide-react';

export const ClientManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const clients = [
    {
      id: 'CLT-001',
      name: 'Michael Johnson',
      email: 'michael.johnson@email.com',
      phone: '+1 (555) 123-4567',
      address: '123 Business Ave, New York, NY',
      type: 'Corporate',
      status: 'active',
      joinDate: '2023-06-15',
      activeCases: 2,
      totalCases: 5,
      totalBilled: '$45,600',
      lastContact: '2024-01-10',
      avatar: 'MJ'
    },
    {
      id: 'CLT-002',
      name: 'Sarah Williams',
      email: 'sarah.williams@email.com',
      phone: '+1 (555) 234-5678',
      address: '456 Oak Street, Los Angeles, CA',
      type: 'Individual',
      status: 'active',
      joinDate: '2023-08-22',
      activeCases: 1,
      totalCases: 2,
      totalBilled: '$12,400',
      lastContact: '2024-01-08',
      avatar: 'SW'
    },
    {
      id: 'CLT-003',
      name: 'Robert Smith',
      email: 'robert.smith@email.com',
      phone: '+1 (555) 345-6789',
      address: '789 Pine Road, Chicago, IL',
      type: 'Individual',
      status: 'inactive',
      joinDate: '2023-03-10',
      activeCases: 0,
      totalCases: 3,
      totalBilled: '$8,900',
      lastContact: '2023-12-15',
      avatar: 'RS'
    },
    {
      id: 'CLT-004',
      name: 'TechStart Inc.',
      email: 'legal@techstart.com',
      phone: '+1 (555) 456-7890',
      address: '321 Innovation Blvd, San Francisco, CA',
      type: 'Corporate',
      status: 'active',
      joinDate: '2024-01-05',
      activeCases: 1,
      totalCases: 1,
      totalBilled: '$15,200',
      lastContact: '2024-01-12',
      avatar: 'TI'
    }
  ];

  const clientTypes = ['all', 'individual', 'corporate'];
  const statusOptions = ['all', 'active', 'inactive'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-100 text-emerald-700';
      case 'inactive': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Corporate': return 'bg-blue-100 text-blue-700';
      case 'Individual': return 'bg-purple-100 text-purple-700';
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
              placeholder="Search clients..."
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
            {clientTypes.map(type => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Client</span>
        </button>
      </div>

      {/* Client Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Clients</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">156</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-emerald-600 mt-2">+8% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Clients</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">142</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <User className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <p className="text-sm text-emerald-600 mt-2">+5% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Corporate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">45</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-purple-600 mt-2">29% of total</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Individual</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">111</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <User className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          <p className="text-sm text-amber-600 mt-2">71% of total</p>
        </div>
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {clients.map((client) => (
          <div key={client.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{client.avatar}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{client.name}</h3>
                  <p className="text-sm text-gray-500">{client.id}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(client.status)}`}>
                  {client.status}
                </span>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{client.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{client.address}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Type:</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(client.type)}`}>
                  {client.type}
                </span>
              </div>
            </div>

            {/* Client Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-gray-50 rounded-xl">
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">{client.activeCases}</div>
                <div className="text-xs text-gray-600">Active Cases</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">{client.totalCases}</div>
                <div className="text-xs text-gray-600">Total Cases</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">{client.totalBilled}</div>
                <div className="text-xs text-gray-600">Total Billed</div>
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-4">
              Last contact: {client.lastContact}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>View</span>
              </button>
              <button className="bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                <MessageSquare className="w-4 h-4" />
              </button>
              <button className="bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Client Activity */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Client Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">MJ</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Michael Johnson sent a message</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Reply</button>
          </div>
          <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">SW</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Sarah Williams uploaded documents</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View</button>
          </div>
        </div>
      </div>
    </div>
  );
};