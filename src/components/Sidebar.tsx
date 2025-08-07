import React from 'react';
import { Logo } from './Logo';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  DollarSign,
  Calendar,
  Search,
  Shield,
  MessageSquare,
  Settings,
  X,
  BookOpen,
  UserCheck,
  Smartphone,
  Database
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeModule: string;
  onModuleChange: (module: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeModule, onModuleChange }) => {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null, color: 'blue' },
    { id: 'cases', label: 'Case Management', icon: Briefcase, badge: '12', color: 'emerald' },
    { id: 'clients', label: 'Client Management', icon: Users, badge: null, color: 'purple' },
    { id: 'documents', label: 'Document Management', icon: FileText, badge: '3', color: 'amber' },
    { id: 'billing', label: 'Billing & Invoicing', icon: DollarSign, badge: null, color: 'green' },
    { id: 'appointments', label: 'Appointments', icon: Calendar, badge: '2', color: 'red' },
    { id: 'research', label: 'Legal Research', icon: Search, badge: null, color: 'indigo' },
    { id: 'compliance', label: 'Compliance & Ethics', icon: Shield, badge: '1', color: 'orange' },
    { id: 'communication', label: 'Communication', icon: MessageSquare, badge: '5', color: 'pink' },
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, badge: null, color: 'teal' },
    { id: 'users', label: 'User Management', icon: UserCheck, badge: null, color: 'cyan' },
    { id: 'mobile', label: 'Mobile Access', icon: Smartphone, badge: null, color: 'violet' },
    { id: 'backup', label: 'Security & Backup', icon: Database, badge: null, color: 'slate' },
  ];

  return (
    <div className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transition-transform duration-300 ease-in-out border-r border-gray-100`}>
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <Logo size="md" />
        <button
          onClick={onClose}
          className="lg:hidden text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="px-4 py-6 space-y-1 max-h-[calc(100vh-120px)] overflow-y-auto">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onModuleChange(item.id)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all duration-200 group ${
              activeModule === item.id
                ? `bg-gradient-to-r from-${item.color}-50 to-${item.color}-100 text-${item.color}-700 border border-${item.color}-200 shadow-sm`
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                activeModule === item.id 
                  ? `bg-${item.color}-200` 
                  : 'bg-gray-100 group-hover:bg-gray-200'
              } transition-colors`}>
                <item.icon className={`w-4 h-4 ${
                  activeModule === item.id 
                    ? `text-${item.color}-700` 
                    : 'text-gray-600 group-hover:text-gray-700'
                }`} />
              </div>
              <span className="font-medium text-sm">{item.label}</span>
            </div>
            {item.badge && (
              <span className="px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-full shadow-sm">
                {item.badge}
              </span>
            )}
          </button>
        ))}
        
        <div className="pt-6 mt-6 border-t border-gray-200">
          <button 
            onClick={() => onModuleChange('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeModule === 'settings'
                ? 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 border border-gray-200'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <div className="p-2 rounded-lg bg-gray-100 group-hover:bg-gray-200 transition-colors">
              <Settings className="w-4 h-4 text-gray-600 group-hover:text-gray-700" />
            </div>
            <span className="font-medium text-sm">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};