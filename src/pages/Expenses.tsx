import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { 
  Plus, 
  Search, 
  Receipt, 
  Calendar, 
  DollarSign, 
  Edit, 
  Trash2,
  FolderOpen,
  Tag
} from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/format';
import { Expense, ExpenseCategory } from '../types';

export const Expenses: React.FC = () => {
  const { expenses, projects, deleteExpense } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | 'all'>('all');
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  const filteredExpenses = expenses.filter(expense => {
    const project = projects.find(p => p.id === expense.projectId);
    
    const matchesSearch = 
      expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project?.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || expense.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (expenseId: string) => {
    deleteExpense(expenseId);
    setShowDeleteModal(null);
  };

  const getCategoryIcon = (category: ExpenseCategory) => {
    switch (category) {
      case ExpenseCategory.MATERIALS:
        return <Tag className="w-4 h-4" />;
      case ExpenseCategory.LABOR:
        return <Receipt className="w-4 h-4" />;
      case ExpenseCategory.TRANSPORT:
        return <Calendar className="w-4 h-4" />;
      case ExpenseCategory.EQUIPMENT:
        return <FolderOpen className="w-4 h-4" />;
      default:
        return <Receipt className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: ExpenseCategory) => {
    switch (category) {
      case ExpenseCategory.MATERIALS:
        return 'bg-blue-100 text-blue-800';
      case ExpenseCategory.LABOR:
        return 'bg-green-100 text-green-800';
      case ExpenseCategory.TRANSPORT:
        return 'bg-yellow-100 text-yellow-800';
      case ExpenseCategory.EQUIPMENT:
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const ExpenseCard: React.FC<{ expense: Expense }> = ({ expense }) => {
    const project = projects.find(p => p.id === expense.projectId);
    
    return (
      <div className="card hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <h3 className="text-lg font-semibold text-gray-900 mr-2">
                {expense.description}
              </h3>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(expense.category)}`}>
                {expense.category.replace('_', ' ')}
              </span>
            </div>
            
            <div className="flex items-center text-sm text-gray-600 mb-2">
              {getCategoryIcon(expense.category)}
              <span className="ml-1">{project?.title || 'Unknown Project'}</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="w-4 h-4 mr-1" />
              {formatDate(expense.date)}
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <Link
              to={`/expenses/${expense.id}`}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
            >
              <Edit className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setShowDeleteModal(expense.id)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Expense Amount */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center">
            <DollarSign className="w-4 h-4 text-gray-400 mr-1" />
            <span className="text-sm text-gray-600">Amount</span>
          </div>
          <div className="text-lg font-semibold text-gray-900">
            {formatCurrency(expense.amount)}
          </div>
        </div>
      </div>
    );
  };

  const getExpensesByCategory = () => {
    const categoryTotals: Record<ExpenseCategory, number> = {
      [ExpenseCategory.MATERIALS]: 0,
      [ExpenseCategory.LABOR]: 0,
      [ExpenseCategory.TRANSPORT]: 0,
      [ExpenseCategory.EQUIPMENT]: 0,
      [ExpenseCategory.MISC]: 0,
    };

    expenses.forEach(expense => {
      categoryTotals[expense.category] += expense.amount;
    });

    return categoryTotals;
  };

  const categoryTotals = getExpensesByCategory();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-gray-600">
            Track project expenses and categorize your costs
          </p>
        </div>
        <Link
          to="/expenses/new"
          className="btn-primary flex items-center justify-center mt-4 sm:mt-0"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Expense
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search expenses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ExpenseCategory | 'all')}
          className="input-field sm:w-48"
        >
          <option value="all">All Categories</option>
          <option value={ExpenseCategory.MATERIALS}>Materials</option>
          <option value={ExpenseCategory.LABOR}>Labor</option>
          <option value={ExpenseCategory.TRANSPORT}>Transport</option>
          <option value={ExpenseCategory.EQUIPMENT}>Equipment</option>
          <option value={ExpenseCategory.MISC}>Miscellaneous</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">{expenses.length}</div>
          <div className="text-sm text-gray-600">Total Expenses</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-red-600">
            {formatCurrency(expenses.reduce((sum, exp) => sum + exp.amount, 0))}
          </div>
          <div className="text-sm text-gray-600">Total Amount</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600">
            {formatCurrency(categoryTotals[ExpenseCategory.MATERIALS])}
          </div>
          <div className="text-sm text-gray-600">Materials</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">
            {formatCurrency(categoryTotals[ExpenseCategory.LABOR])}
          </div>
          <div className="text-sm text-gray-600">Labor</div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Expenses by Category</h3>
        <div className="space-y-3">
          {Object.entries(categoryTotals).map(([category, amount]) => {
            if (amount === 0) return null;
            
            const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
            const percentage = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
            
            return (
              <div key={category} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700 capitalize">
                    {category.replace('_', ' ')}
                  </span>
                  <span className="text-gray-600">{formatCurrency(amount)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${getCategoryColor(category as ExpenseCategory).split(' ')[0]}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expense List */}
      <div className="space-y-4">
        {filteredExpenses.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-gray-400 mb-4">
              <Receipt className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || categoryFilter !== 'all' ? 'No expenses found' : 'No expenses yet'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || categoryFilter !== 'all'
                ? 'Try adjusting your search or filter criteria'
                : 'Start by adding your first expense'
              }
            </p>
            {!searchTerm && categoryFilter === 'all' && (
              <Link to="/expenses/new" className="btn-primary">
                <Plus className="w-5 h-5 mr-2" />
                Add Your First Expense
              </Link>
            )}
          </div>
        ) : (
          filteredExpenses.map((expense) => (
            <ExpenseCard key={expense.id} expense={expense} />
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Expense
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this expense? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeleteModal(null)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteModal)}
                className="btn-danger flex-1"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
