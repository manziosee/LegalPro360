import React from 'react';
import {
  TrendingUp,
  Clock,
  Plus,
  Users,
  FileText,
  DollarSign,
  Calendar,
  Briefcase,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Active Cases', value: '24', change: '+12%', trend: 'up', color: 'blue', icon: Briefcase },
    { label: 'Total Clients', value: '156', change: '+8%', trend: 'up', color: 'emerald', icon: Users },
    { label: 'Monthly Revenue', value: '$45,600', change: '+15%', trend: 'up', color: 'amber', icon: DollarSign },
    { label: 'Pending Tasks', value: '18', change: '-5%', trend: 'down', color: 'red', icon: Clock },
  ];

  const recentActivity = [
    { type: 'case', title: 'New case filed: Johnson vs. Tech Corp', time: '2 hours ago', status: 'new', priority: 'high' },
    { type: 'client', title: 'Client meeting scheduled with Sarah Williams', time: '4 hours ago', status: 'scheduled', priority: 'medium' },
    { type: 'document', title: 'Contract review completed for ABC Holdings', time: '1 day ago', status: 'completed', priority: 'low' },
    { type: 'billing', title: 'Invoice #INV-2024-001 sent to client', time: '2 days ago', status: 'sent', priority: 'medium' },
    { type: 'compliance', title: 'Ethics review completed for Case #2024-045', time: '3 days ago', status: 'completed', priority: 'high' },
  ];

  const upcomingDeadlines = [
    { case: 'Smith vs. Johnson', task: 'File motion to dismiss', date: '2024-01-15', priority: 'high', daysLeft: 3 },
    { case: 'Corporate Merger - ABC Inc', task: 'Due diligence review', date: '2024-01-18', priority: 'medium', daysLeft: 6 },
    { case: 'Estate Planning - Williams', task: 'Draft will documents', date: '2024-01-22', priority: 'low', daysLeft: 10 },
    { case: 'IP Litigation - TechStart', task: 'Patent filing deadline', date: '2024-01-25', priority: 'high', daysLeft: 13 },
  ];

  const quickActions = [
    { label: 'New Case', icon: Plus, color: 'blue', description: 'Create a new case file' },
    { label: 'Add Client', icon: Users, color: 'emerald', description: 'Register new client' },
    { label: 'Upload Document', icon: FileText, color: 'amber', description: 'Add case documents' },
    { label: 'Create Invoice', icon: DollarSign, color: 'purple', description: 'Generate client invoice' },
    { label: 'Schedule Meeting', icon: Calendar, color: 'indigo', description: 'Book appointment' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 group">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                stat.color === 'blue' ? 'bg-blue-100' :
                stat.color === 'emerald' ? 'bg-emerald-100' :
                stat.color === 'amber' ? 'bg-amber-100' : 'bg-red-100'
              }`}>
                <stat.icon className={`w-6 h-6 ${
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'emerald' ? 'text-emerald-600' :
                  stat.color === 'amber' ? 'text-amber-600' : 'text-red-600'
                }`} />
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                stat.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
              }`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                <span>{stat.change}</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {quickActions.map((action, index) => (
            <button key={index} className={`flex flex-col items-center p-6 border-2 border-dashed border-gray-200 rounded-xl hover:border-${action.color}-300 hover:bg-${action.color}-50 transition-all duration-200 group`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:bg-${action.color}-100 transition-colors ${
                action.color === 'blue' ? 'bg-blue-50' :
                action.color === 'emerald' ? 'bg-emerald-50' :
                action.color === 'amber' ? 'bg-amber-50' :
                action.color === 'purple' ? 'bg-purple-50' : 'bg-indigo-50'
              }`}>
                <action.icon className={`w-6 h-6 ${
                  action.color === 'blue' ? 'text-blue-600' :
                  action.color === 'emerald' ? 'text-emerald-600' :
                  action.color === 'amber' ? 'text-amber-600' :
                  action.color === 'purple' ? 'text-purple-600' : 'text-indigo-600'
                }`} />
              </div>
              <span className="text-sm font-medium text-gray-900 mb-1">{action.label}</span>
              <span className="text-xs text-gray-500 text-center">{action.description}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200">
                <div className={`w-3 h-3 rounded-full mt-2 ${
                  activity.status === 'new' ? 'bg-blue-500' :
                  activity.status === 'scheduled' ? 'bg-amber-500' :
                  activity.status === 'completed' ? 'bg-emerald-500' : 'bg-gray-500'
                }`}></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      activity.priority === 'high' ? 'bg-red-100 text-red-700' :
                      activity.priority === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {activity.priority}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Upcoming Deadlines</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View Calendar</button>
          </div>
          <div className="space-y-4">
            {upcomingDeadlines.map((deadline, index) => (
              <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200">
                <div className="flex items-start space-x-3">
                  <div className={`w-4 h-4 rounded-full mt-1 ${
                    deadline.priority === 'high' ? 'bg-red-500' :
                    deadline.priority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{deadline.case}</p>
                    <p className="text-xs text-gray-600">{deadline.task}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700">{deadline.date}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">{deadline.daysLeft} days left</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};