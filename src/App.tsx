import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/modules/Dashboard';
import { CaseManagement } from './components/modules/CaseManagement';
import { ClientManagement } from './components/modules/ClientManagement';
import { DocumentManagement } from './components/modules/DocumentManagement';
import { BillingInvoicing } from './components/modules/BillingInvoicing';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeModule, setActiveModule] = useState('dashboard');

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard />;
      case 'cases':
        return <CaseManagement />;
      case 'clients':
        return <ClientManagement />;
      case 'documents':
        return <DocumentManagement />;
      case 'billing':
        return <BillingInvoicing />;
      case 'appointments':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">Appointments</h2><p className="text-gray-600">Appointment scheduling module coming soon...</p></div>;
      case 'research':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">Legal Research</h2><p className="text-gray-600">Legal research module coming soon...</p></div>;
      case 'compliance':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">Compliance & Ethics</h2><p className="text-gray-600">Compliance and ethics module coming soon...</p></div>;
      case 'communication':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">Communication Hub</h2><p className="text-gray-600">Communication module coming soon...</p></div>;
      case 'knowledge':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">Knowledge Base</h2><p className="text-gray-600">Knowledge base module coming soon...</p></div>;
      case 'users':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">User Management</h2><p className="text-gray-600">User management module coming soon...</p></div>;
      case 'mobile':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">Mobile Access</h2><p className="text-gray-600">Mobile access settings coming soon...</p></div>;
      case 'backup':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">Security & Backup</h2><p className="text-gray-600">Security and backup settings coming soon...</p></div>;
      case 'settings':
        return <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"><h2 className="text-2xl font-bold text-gray-900 mb-4">System Settings</h2><p className="text-gray-600">System settings coming soon...</p></div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          activeModule={activeModule}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          {renderActiveModule()}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}

export default App;