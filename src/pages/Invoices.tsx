import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { 
  Plus, 
  Search, 
  FileText, 
  DollarSign, 
  Calendar, 
  Edit, 
  Trash2,
  Download,
  Send,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { formatCurrency, formatDate, getStatusColor, isOverdue } from '../utils/format';
import { Invoice, InvoiceStatus } from '../types';

export const Invoices: React.FC = () => {
  const { invoices, customers, projects, payments, deleteInvoice } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  const filteredInvoices = invoices.filter(invoice => {
    const customer = customers.find(c => c.id === invoice.customerId);
    const project = projects.find(p => p.id === invoice.projectId);
    
    const matchesSearch = 
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project?.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (invoiceId: string) => {
    deleteInvoice(invoiceId);
    setShowDeleteModal(null);
  };

  const getStatusIcon = (status: InvoiceStatus, dueDate: Date) => {
    if (status === InvoiceStatus.PAID) {
      return <CheckCircle className="w-4 h-4" />;
    } else if (status === InvoiceStatus.SENT && isOverdue(dueDate)) {
      return <AlertTriangle className="w-4 h-4" />;
    } else if (status === InvoiceStatus.SENT) {
      return <Clock className="w-4 h-4" />;
    } else {
      return <FileText className="w-4 h-4" />;
    }
  };

  const getTotalPaid = (invoiceId: string) => {
    return payments
      .filter(payment => payment.invoiceId === invoiceId)
      .reduce((sum, payment) => sum + payment.amount, 0);
  };

  const InvoiceCard: React.FC<{ invoice: Invoice }> = ({ invoice }) => {
    const customer = customers.find(c => c.id === invoice.customerId);
    const project = projects.find(p => p.id === invoice.projectId);
    const totalPaid = getTotalPaid(invoice.id);
    const remaining = invoice.total - totalPaid;
    
    return (
      <div className="card hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <h3 className="text-lg font-semibold text-gray-900 mr-2">
                {invoice.invoiceNumber}
              </h3>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(invoice.status)}`}>
                {invoice.status.replace('_', ' ')}
              </span>
            </div>
            
            <div className="flex items-center text-sm text-gray-600 mb-2">
              {getStatusIcon(invoice.status, invoice.dueDate)}
              <span className="ml-1">{customer?.name || 'Unknown Customer'}</span>
              <span className="mx-2">•</span>
              <span>{project?.title || 'Unknown Project'}</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="w-4 h-4 mr-1" />
              Due: {formatDate(invoice.dueDate)}
              {isOverdue(invoice.dueDate) && invoice.status === InvoiceStatus.SENT && (
                <span className="ml-2 text-red-600 font-medium">(Overdue)</span>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
              <Download className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg">
              <Send className="w-4 h-4" />
            </button>
            <Link
              to={`/invoices/${invoice.id}`}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
            >
              <Edit className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setShowDeleteModal(invoice.id)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Invoice Amounts */}
        <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-100">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {formatCurrency(invoice.total)}
            </div>
            <div className="text-xs text-gray-500">Total</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-green-600">
              {formatCurrency(totalPaid)}
            </div>
            <div className="text-xs text-gray-500">Paid</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-semibold ${remaining > 0 ? 'text-red-600' : 'text-green-600'}`}>
              {formatCurrency(remaining)}
            </div>
            <div className="text-xs text-gray-500">Remaining</div>
          </div>
        </div>

        {/* Payment Progress */}
        {invoice.total > 0 && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Payment Progress</span>
              <span>{Math.round((totalPaid / invoice.total) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((totalPaid / invoice.total) * 100, 100)}%` }}
              />
            </div>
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
          <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-600">
            Manage invoices, track payments, and monitor overdue accounts
          </p>
        </div>
        <Link
          to="/invoices/new"
          className="btn-primary flex items-center justify-center mt-4 sm:mt-0"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Invoice
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search invoices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as InvoiceStatus | 'all')}
          className="input-field sm:w-48"
        >
          <option value="all">All Status</option>
          <option value={InvoiceStatus.DRAFT}>Draft</option>
          <option value={InvoiceStatus.SENT}>Sent</option>
          <option value={InvoiceStatus.PAID}>Paid</option>
          <option value={InvoiceStatus.OVERDUE}>Overdue</option>
          <option value={InvoiceStatus.CANCELLED}>Cancelled</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">{invoices.length}</div>
          <div className="text-sm text-gray-600">Total Invoices</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600">
            {invoices.filter(i => i.status === InvoiceStatus.SENT).length}
          </div>
          <div className="text-sm text-gray-600">Sent</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">
            {invoices.filter(i => i.status === InvoiceStatus.PAID).length}
          </div>
          <div className="text-sm text-gray-600">Paid</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-red-600">
            {invoices.filter(i => i.status === InvoiceStatus.SENT && isOverdue(i.dueDate)).length}
          </div>
          <div className="text-sm text-gray-600">Overdue</div>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">
            {formatCurrency(invoices.reduce((sum, inv) => sum + inv.total, 0))}
          </div>
          <div className="text-sm text-gray-600">Total Invoiced</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">
            {formatCurrency(invoices.reduce((sum, inv) => {
              const paid = getTotalPaid(inv.id);
              return sum + paid;
            }, 0))}
          </div>
          <div className="text-sm text-gray-600">Total Collected</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-red-600">
            {formatCurrency(invoices.reduce((sum, inv) => {
              const paid = getTotalPaid(inv.id);
              return sum + (inv.total - paid);
            }, 0))}
          </div>
          <div className="text-sm text-gray-600">Outstanding</div>
        </div>
      </div>

      {/* Invoice List */}
      <div className="space-y-4">
        {filteredInvoices.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-gray-400 mb-4">
              <FileText className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || statusFilter !== 'all' ? 'No invoices found' : 'No invoices yet'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your search or filter criteria'
                : 'Start by creating your first invoice'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <Link to="/invoices/new" className="btn-primary">
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Invoice
              </Link>
            )}
          </div>
        ) : (
          filteredInvoices.map((invoice) => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Invoice
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this invoice? This action cannot be undone and will also delete related payments.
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
