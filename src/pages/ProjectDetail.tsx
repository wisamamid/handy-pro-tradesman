import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { 
  ArrowLeft, 
  Save, 
  Calendar, 
  DollarSign, 
  User, 
  FileText,
  Receipt,
  Plus
} from 'lucide-react';
import { Project, ProjectType, ProjectStatus } from '../types';
import { formatCurrency, formatDate } from '../utils/format';

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    getProject, 
    getCustomer, 
    addProject, 
    updateProject,
    invoices,
    expenses,
    quotes
  } = useAppStore();
  
  const isNew = id === 'new';
  const project = isNew ? null : getProject(id!);
  const customers = useAppStore(state => state.customers);
  
  const [formData, setFormData] = useState({
    title: '',
    type: ProjectType.GENERAL,
    customerId: '',
    description: '',
    status: ProjectStatus.QUOTE,
    revenue: 0,
    startDate: '',
    endDate: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        type: project.type,
        customerId: project.customerId,
        description: project.description || '',
        status: project.status,
        revenue: project.revenue,
        startDate: project.startDate ? project.startDate.toISOString().split('T')[0] : '',
        endDate: project.endDate ? project.endDate.toISOString().split('T')[0] : '',
      });
    }
  }, [project]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Project title is required';
    }
    
    if (!formData.customerId) {
      newErrors.customerId = 'Please select a customer';
    }
    
    if (formData.revenue < 0) {
      newErrors.revenue = 'Revenue cannot be negative';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      const projectData = {
        title: formData.title.trim(),
        type: formData.type,
        customerId: formData.customerId,
        description: formData.description.trim() || undefined,
        status: formData.status,
        revenue: formData.revenue,
        expenses: project?.expenses || 0,
        profit: formData.revenue - (project?.expenses || 0),
        startDate: formData.startDate ? new Date(formData.startDate) : undefined,
        endDate: formData.endDate ? new Date(formData.endDate) : undefined,
      };
      
      if (isNew) {
        addProject(projectData);
      } else {
        updateProject(id!, projectData);
      }
      
      navigate('/projects');
    } catch (error) {
      console.error('Error saving project:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const customer = formData.customerId ? getCustomer(formData.customerId) : null;
  const projectInvoices = invoices.filter(inv => inv.projectId === id);
  const projectExpenses = expenses.filter(exp => exp.projectId === id);
  const projectQuotes = quotes.filter(quote => quote.projectId === id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/projects')}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isNew ? 'New Project' : 'Edit Project'}
          </h1>
          <p className="text-gray-600">
            {isNew ? 'Create a new project' : 'Update project information'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Project Information
              </h2>
              
              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className={`input-field ${errors.title ? 'border-red-500' : ''}`}
                    placeholder="Enter project title"
                    required
                  />
                  {errors.title && (
                    <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                  )}
                </div>

                {/* Type and Customer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                      Project Type
                    </label>
                    <select
                      id="type"
                      value={formData.type}
                      onChange={(e) => handleInputChange('type', e.target.value as ProjectType)}
                      className="input-field"
                    >
                      <option value={ProjectType.CARPENTRY}>Carpentry</option>
                      <option value={ProjectType.PAINTING}>Painting</option>
                      <option value={ProjectType.ELECTRICAL}>Electrical</option>
                      <option value={ProjectType.PLUMBING}>Plumbing</option>
                      <option value={ProjectType.GENERAL}>General</option>
                      <option value={ProjectType.OTHER}>Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="customerId" className="block text-sm font-medium text-gray-700 mb-1">
                      Customer *
                    </label>
                    <select
                      id="customerId"
                      value={formData.customerId}
                      onChange={(e) => handleInputChange('customerId', e.target.value)}
                      className={`input-field ${errors.customerId ? 'border-red-500' : ''}`}
                      required
                    >
                      <option value="">Select a customer</option>
                      {customers.map(customer => (
                        <option key={customer.id} value={customer.id}>
                          {customer.name}
                        </option>
                      ))}
                    </select>
                    {errors.customerId && (
                      <p className="text-red-500 text-sm mt-1">{errors.customerId}</p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="input-field min-h-[100px] resize-none"
                    placeholder="Describe the project details"
                    rows={4}
                  />
                </div>

                {/* Status and Revenue */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      id="status"
                      value={formData.status}
                      onChange={(e) => handleInputChange('status', e.target.value as ProjectStatus)}
                      className="input-field"
                    >
                      <option value={ProjectStatus.QUOTE}>Quote</option>
                      <option value={ProjectStatus.IN_PROGRESS}>In Progress</option>
                      <option value={ProjectStatus.COMPLETED}>Completed</option>
                      <option value={ProjectStatus.ON_HOLD}>On Hold</option>
                      <option value={ProjectStatus.CANCELLED}>Cancelled</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="revenue" className="block text-sm font-medium text-gray-700 mb-1">
                      Revenue
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="number"
                        id="revenue"
                        value={formData.revenue}
                        onChange={(e) => handleInputChange('revenue', parseFloat(e.target.value) || 0)}
                        className={`input-field pl-10 ${errors.revenue ? 'border-red-500' : ''}`}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                      />
                    </div>
                    {errors.revenue && (
                      <p className="text-red-500 text-sm mt-1">{errors.revenue}</p>
                    )}
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                      Start Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="date"
                        id="startDate"
                        value={formData.startDate}
                        onChange={(e) => handleInputChange('startDate', e.target.value)}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                      End Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="date"
                        id="endDate"
                        value={formData.endDate}
                        onChange={(e) => handleInputChange('endDate', e.target.value)}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="btn-secondary flex-1 sm:flex-none"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex-1 sm:flex-none flex items-center justify-center"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                ) : (
                  <Save className="w-5 h-5 mr-2" />
                )}
                {isLoading ? 'Saving...' : isNew ? 'Create Project' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar - Project Summary */}
        {!isNew && project && (
          <div className="space-y-6">
            {/* Customer Info */}
            {customer && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Customer
                </h3>
                <div className="space-y-2">
                  <p className="font-medium text-gray-900">{customer.name}</p>
                  {customer.phone && (
                    <p className="text-sm text-gray-600">{customer.phone}</p>
                  )}
                  {customer.email && (
                    <p className="text-sm text-gray-600">{customer.email}</p>
                  )}
                </div>
              </div>
            )}

            {/* Project Stats */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Revenue</span>
                  <span className="font-medium">{formatCurrency(project.revenue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expenses</span>
                  <span className="font-medium">{formatCurrency(project.expenses)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-gray-900 font-medium">Profit</span>
                  <span className={`font-medium ${project.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(project.profit)}
                  </span>
                </div>
              </div>
            </div>

            {/* Related Items */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Related Items</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Quotes</span>
                  <span className="font-medium">{projectQuotes.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Invoices</span>
                  <span className="font-medium">{projectInvoices.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Expenses</span>
                  <span className="font-medium">{projectExpenses.length}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
