import React from 'react';
import { Bell, User, Menu, Search, Plus } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  activeModule: string;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, activeModule }) => {
  const getModuleTitle = (module: string) => {
    const titles: { [key: string]: string } = {
      dashboard: 'Dashboard Overview',
      cases: 'Case Management',
      clients: 'Client Management',
      documents: 'Document Management',
      billing: 'Billing & Invoicing',
      appointments: 'Appointments',
      research: 'Legal Research',
      compliance: 'Compliance & Ethics',
      communication: 'Communication Hub',
      knowledge: 'Knowledge Base',
      users: 'User Management',
      mobile: 'Mobile Access',
      backup: 'Security & Backup',
      settings: 'System Settings'
    };
    return titles[module] || 'LegalPro360';
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{getModuleTitle(activeModule)}</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your legal practice efficiently</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="hidden md:flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2 min-w-[300px]">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search cases, clients, documents..."
              className="bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 flex-1"
            />
          </div>

          {/* Quick Add Button */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors shadow-sm">
            <Plus className="w-5 h-5" />
          </button>

          {/* Notifications */}
          <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900">John Anderson</p>
              <p className="text-xs text-gray-500">Senior Partner</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center shadow-sm">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};