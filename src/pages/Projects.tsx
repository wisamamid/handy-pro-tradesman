import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { 
  Plus, 
  Search, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  Edit, 
  Trash2,
  FolderOpen,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { formatCurrency, formatDate, getStatusColor } from '../utils/format';
import { Project, ProjectStatus, ProjectType } from '../types';

export const Projects: React.FC = () => {
  const { projects, customers, deleteProject } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customers.find(c => c.id === project.customerId)?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (projectId: string) => {
    deleteProject(projectId);
    setShowDeleteModal(null);
  };

  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.COMPLETED:
        return <CheckCircle className="w-4 h-4" />;
      case ProjectStatus.IN_PROGRESS:
        return <Clock className="w-4 h-4" />;
      case ProjectStatus.QUOTE:
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <FolderOpen className="w-4 h-4" />;
    }
  };

  const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
    const customer = customers.find(c => c.id === project.customerId);
    
    return (
      <div className="card hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <h3 className="text-lg font-semibold text-gray-900 mr-2">
                {project.title}
              </h3>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                {project.status.replace('_', ' ')}
              </span>
            </div>
            
            <div className="flex items-center text-sm text-gray-600 mb-2">
              {getStatusIcon(project.status)}
              <span className="ml-1 capitalize">{project.type.replace('_', ' ')}</span>
              <span className="mx-2">•</span>
              <span>{customer?.name || 'Unknown Customer'}</span>
            </div>
            
            {project.description && (
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {project.description}
              </p>
            )}
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <Link
              to={`/projects/${project.id}`}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
            >
              <Edit className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setShowDeleteModal(project.id)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-100">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {formatCurrency(project.revenue)}
            </div>
            <div className="text-xs text-gray-500">Revenue</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {formatCurrency(project.expenses)}
            </div>
            <div className="text-xs text-gray-500">Expenses</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-semibold ${project.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(project.profit)}
            </div>
            <div className="text-xs text-gray-500">Profit</div>
          </div>
        </div>

        {/* Dates */}
        {(project.startDate || project.endDate) && (
          <div className="flex items-center justify-between text-xs text-gray-500 mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center">
              <Calendar className="w-3 h-3 mr-1" />
              {project.startDate && formatDate(project.startDate)}
              {project.startDate && project.endDate && ' - '}
              {project.endDate && formatDate(project.endDate)}
            </div>
            {project.endDate && (
              <div className="flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                {Math.ceil((project.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days left
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600">
            Track your projects, revenue, and expenses
          </p>
        </div>
        <Link
          to="/projects/new"
          className="btn-primary flex items-center justify-center mt-4 sm:mt-0"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Project
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | 'all')}
          className="input-field sm:w-48"
        >
          <option value="all">All Status</option>
          <option value={ProjectStatus.QUOTE}>Quote</option>
          <option value={ProjectStatus.IN_PROGRESS}>In Progress</option>
          <option value={ProjectStatus.COMPLETED}>Completed</option>
          <option value={ProjectStatus.ON_HOLD}>On Hold</option>
          <option value={ProjectStatus.CANCELLED}>Cancelled</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">{projects.length}</div>
          <div className="text-sm text-gray-600">Total Projects</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600">
            {projects.filter(p => p.status === ProjectStatus.IN_PROGRESS).length}
          </div>
          <div className="text-sm text-gray-600">Active</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">
            {formatCurrency(projects.reduce((sum, p) => sum + p.revenue, 0))}
          </div>
          <div className="text-sm text-gray-600">Total Revenue</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600">
            {formatCurrency(projects.reduce((sum, p) => sum + p.profit, 0))}
          </div>
          <div className="text-sm text-gray-600">Total Profit</div>
        </div>
      </div>

      {/* Project List */}
      <div className="space-y-4">
        {filteredProjects.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-gray-400 mb-4">
              <FolderOpen className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || statusFilter !== 'all' ? 'No projects found' : 'No projects yet'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your search or filter criteria'
                : 'Start by creating your first project'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <Link to="/projects/new" className="btn-primary">
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Project
              </Link>
            )}
          </div>
        ) : (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Project
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this project? This action cannot be undone and will also delete related invoices and expenses.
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
