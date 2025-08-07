import React, { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  DollarSign,
  Clock,
  FileText,
  Send,
  Eye,
  Edit,
  Download,
  Calendar,
  User,
  CreditCard,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  XCircle
} from 'lucide-react';

export const BillingInvoicing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'invoices' | 'time-tracking' | 'expenses'>('invoices');

  const invoices = [
    {
      id: 'INV-2024-001',
      clientName: 'Michael Johnson',
      caseId: 'CASE-2024-001',
      caseName: 'Johnson vs. Tech Corp',
      amount: '$4,500.00',
      status: 'paid',
      issueDate: '2024-01-01',
      dueDate: '2024-01-31',
      paidDate: '2024-01-15',
      hours: 18,
      rate: '$250/hr'
    },
    {
      id: 'INV-2024-002',
      clientName: 'Sarah Williams',
      caseId: 'CASE-2024-002',
      caseName: 'Estate Planning - Williams',
      amount: '$2,800.00',
      status: 'pending',
      issueDate: '2024-01-05',
      dueDate: '2024-02-05',
      paidDate: null,
      hours: 14,
      rate: '$200/hr'
    },
    {
      id: 'INV-2024-003',
      clientName: 'TechStart Inc.',
      caseId: 'CASE-2024-004',
      caseName: 'IP Patent Filing',
      amount: '$6,200.00',
      status: 'overdue',
      issueDate: '2023-12-15',
      dueDate: '2024-01-15',
      paidDate: null,
      hours: 24,
      rate: '$250/hr'
    },
    {
      id: 'INV-2024-004',
      clientName: 'Robert Smith',
      caseId: 'CASE-2024-003',
      caseName: 'Divorce Settlement',
      amount: '$3,600.00',
      status: 'draft',
      issueDate: '2024-01-12',
      dueDate: '2024-02-12',
      paidDate: null,
      hours: 16,
      rate: '$225/hr'
    }
  ];

  const timeEntries = [
    {
      id: 'TIME-001',
      date: '2024-01-12',
      client: 'Michael Johnson',
      case: 'Johnson vs. Tech Corp',
      description: 'Contract review and analysis',
      hours: 3.5,
      rate: 250,
      amount: 875,
      lawyer: 'John Anderson',
      billable: true
    },
    {
      id: 'TIME-002',
      date: '2024-01-12',
      client: 'Sarah Williams',
      case: 'Estate Planning - Williams',
      description: 'Client consultation and document preparation',
      hours: 2.0,
      rate: 200,
      amount: 400,
      lawyer: 'Emily Davis',
      billable: true
    },
    {
      id: 'TIME-003',
      date: '2024-01-11',
      client: 'TechStart Inc.',
      case: 'IP Patent Filing',
      description: 'Patent research and filing preparation',
      hours: 4.0,
      rate: 250,
      amount: 1000,
      lawyer: 'John Anderson',
      billable: true
    },
    {
      id: 'TIME-004',
      date: '2024-01-11',
      client: 'Internal',
      case: 'Administrative',
      description: 'Team meeting and case review',
      hours: 1.5,
      rate: 0,
      amount: 0,
      lawyer: 'John Anderson',
      billable: false
    }
  ];

  const expenses = [
    {
      id: 'EXP-001',
      date: '2024-01-10',
      client: 'Michael Johnson',
      case: 'Johnson vs. Tech Corp',
      description: 'Court filing fees',
      amount: 350,
      category: 'Court Fees',
      receipt: true,
      billable: true
    },
    {
      id: 'EXP-002',
      date: '2024-01-08',
      client: 'Sarah Williams',
      case: 'Estate Planning - Williams',
      description: 'Document notarization',
      amount: 75,
      category: 'Notary',
      receipt: true,
      billable: true
    },
    {
      id: 'EXP-003',
      date: '2024-01-05',
      client: 'TechStart Inc.',
      case: 'IP Patent Filing',
      description: 'Patent office fees',
      amount: 1200,
      category: 'Government Fees',
      receipt: true,
      billable: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-emerald-100 text-emerald-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      case 'overdue': return 'bg-red-100 text-red-700';
      case 'draft': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'pending': return <Clock className="w-4 h-4 text-amber-600" />;
      case 'overdue': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'draft': return <FileText className="w-4 h-4 text-gray-600" />;
      default: return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Revenue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">$45,600</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <p className="text-sm text-emerald-600 mt-2">+15% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Outstanding</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">$8,800</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          <p className="text-sm text-amber-600 mt-2">3 pending invoices</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Billable Hours</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">156</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-blue-600 mt-2">This month</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">$235</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-purple-600 mt-2">Per hour</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('invoices')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'invoices'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Invoices
            </button>
            <button
              onClick={() => setActiveTab('time-tracking')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'time-tracking'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Time Tracking
            </button>
            <button
              onClick={() => setActiveTab('expenses')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'expenses'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Expenses
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'invoices' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">Invoices</h3>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>New Invoice</span>
                </button>
              </div>

              <div className="space-y-3">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(invoice.status)}
                        <div>
                          <h4 className="font-medium text-gray-900">{invoice.id}</h4>
                          <p className="text-sm text-gray-500">{invoice.clientName}</p>
                        </div>
                      </div>
                      <div className="hidden md:block">
                        <p className="text-sm font-medium text-gray-900">{invoice.caseName}</p>
                        <p className="text-sm text-gray-500">{invoice.hours} hours @ {invoice.rate}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">{invoice.amount}</p>
                        <p className="text-sm text-gray-500">Due: {invoice.dueDate}</p>
                      </div>
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(invoice.status)}`}>
                        {invoice.status}
                      </span>
                      <div className="flex items-center space-x-1">
                        <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                        {invoice.status === 'draft' && (
                          <button className="p-2 text-gray-400 hover:text-green-600 transition-colors">
                            <Send className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'time-tracking' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">Time Entries</h3>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Log Time</span>
                </button>
              </div>

              <div className="space-y-3">
                {timeEntries.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{entry.hours}</div>
                        <div className="text-xs text-gray-500">hours</div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{entry.description}</h4>
                        <p className="text-sm text-gray-500">{entry.client} - {entry.case}</p>
                        <p className="text-sm text-gray-500">{entry.date} by {entry.lawyer}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">${entry.amount}</p>
                        <p className="text-sm text-gray-500">${entry.rate}/hr</p>
                      </div>
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                        entry.billable ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {entry.billable ? 'Billable' : 'Non-billable'}
                      </span>
                      <div className="flex items-center space-x-1">
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'expenses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">Expenses</h3>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Add Expense</span>
                </button>
              </div>

              <div className="space-y-3">
                {expenses.map((expense) => (
                  <div key={expense.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <FileText className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{expense.description}</h4>
                        <p className="text-sm text-gray-500">{expense.client} - {expense.case}</p>
                        <p className="text-sm text-gray-500">{expense.date} - {expense.category}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">${expense.amount}</p>
                        <div className="flex items-center space-x-2">
                          {expense.receipt && (
                            <span className="text-xs text-emerald-600">Receipt attached</span>
                          )}
                        </div>
                      </div>
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                        expense.billable ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {expense.billable ? 'Billable' : 'Non-billable'}
                      </span>
                      <div className="flex items-center space-x-1">
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};