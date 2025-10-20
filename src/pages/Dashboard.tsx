import React from 'react';
import { useAppStore } from '../store';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  FolderOpen, 
  AlertTriangle,
  Calendar,
  BarChart3
} from 'lucide-react';
import { formatCurrency } from '../utils/format';

export const Dashboard: React.FC = () => {
  const { getDashboardStats, getChartData } = useAppStore();
  const stats = getDashboardStats();
  const chartData = getChartData();

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    trend?: string;
  }> = ({ title, value, icon: Icon, color, trend }) => (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className="text-sm text-green-600 flex items-center mt-1">
              <TrendingUp className="w-4 h-4 mr-1" />
              {trend}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Overview of your business performance</p>
        </div>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          color="bg-green-500"
        />
        <StatCard
          title="Net Profit"
          value={formatCurrency(stats.netProfit)}
          icon={TrendingUp}
          color="bg-blue-500"
        />
        <StatCard
          title="Active Projects"
          value={stats.activeProjects}
          icon={FolderOpen}
          color="bg-purple-500"
        />
        <StatCard
          title="Total Customers"
          value={stats.totalCustomers}
          icon={Users}
          color="bg-orange-500"
        />
      </div>

      {/* Alerts */}
      {(stats.unpaidInvoices > 0 || stats.overdueInvoices > 0) && (
        <div className="card bg-red-50 border-red-200">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-red-800">Payment Alerts</h3>
              <p className="text-sm text-red-600">
                {stats.unpaidInvoices} unpaid invoices
                {stats.overdueInvoices > 0 && `, ${stats.overdueInvoices} overdue`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue by Project Type */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue by Type</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {chartData.revenueByType
              .filter(item => item.amount > 0)
              .sort((a, b) => b.amount - a.amount)
              .map((item) => {
                const maxAmount = Math.max(...chartData.revenueByType.map(i => i.amount));
                const percentage = maxAmount > 0 ? (item.amount / maxAmount) * 100 : 0;
                
                return (
                  <div key={item.type} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700 capitalize">
                        {item.type.replace('_', ' ')}
                      </span>
                      <span className="text-gray-600">{formatCurrency(item.amount)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Top Customers */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Customers</h3>
            <Users className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {chartData.topCustomers.map((item, index) => (
              <div key={item.customer.id} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium text-gray-600 mr-3">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.customer.name}</p>
                    <p className="text-xs text-gray-500">{item.customer.phone || 'No phone'}</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {formatCurrency(item.revenue)}
                </span>
              </div>
            ))}
            {chartData.topCustomers.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No customers yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Profit Trend */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Profit Trend</h3>
          <Calendar className="w-5 h-5 text-gray-400" />
        </div>
        <div className="space-y-3">
          {chartData.profitTrend.map((item, index) => {
            const maxProfit = Math.max(...chartData.profitTrend.map(i => i.profit));
            const minProfit = Math.min(...chartData.profitTrend.map(i => i.profit));
            const range = maxProfit - minProfit;
            const height = range > 0 ? ((item.profit - minProfit) / range) * 100 : 50;
            
            return (
              <div key={item.month} className="flex items-end space-x-2">
                <div className="flex-1">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{item.month}</span>
                    <span>{formatCurrency(item.profit)}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        item.profit >= 0 ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.max(height, 5)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button className="btn-primary text-center">
            Add Customer
          </button>
          <button className="btn-secondary text-center">
            New Project
          </button>
          <button className="btn-secondary text-center">
            Create Invoice
          </button>
          <button className="btn-secondary text-center">
            Add Expense
          </button>
        </div>
      </div>
    </div>
  );
};
