import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { Plus, Search, Phone, Mail, MapPin, Edit, Trash2 } from 'lucide-react';
import { formatPhoneNumber, truncateText } from '../utils/format';
import { Customer } from '../types';

export const Customers: React.FC = () => {
  const { customers, deleteCustomer } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone?.includes(searchTerm) ||
    customer.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (customerId: string) => {
    deleteCustomer(customerId);
    setShowDeleteModal(null);
  };

  const CustomerCard: React.FC<{ customer: Customer }> = ({ customer }) => (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-900 mr-2">
              {customer.name}
            </h3>
          </div>
          
          <div className="space-y-1 text-sm text-gray-600">
            {customer.phone && (
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                {formatPhoneNumber(customer.phone)}
              </div>
            )}
            {customer.email && (
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                {customer.email}
              </div>
            )}
            {customer.address && (
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="truncate">{truncateText(customer.address, 50)}</span>
              </div>
            )}
          </div>
          
          {customer.notes && (
            <p className="text-sm text-gray-500 mt-2">
              {truncateText(customer.notes, 100)}
            </p>
          )}
        </div>
        
        <div className="flex items-center space-x-2 ml-4">
          <Link
            to={`/customers/${customer.id}`}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
          >
            <Edit className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setShowDeleteModal(customer.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
          <p className="text-gray-600">
            Manage your customer relationships and project history
          </p>
        </div>
        <Link
          to="/customers/new"
          className="btn-primary flex items-center justify-center mt-4 sm:mt-0"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Customer
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search customers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-10"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">{customers.length}</div>
          <div className="text-sm text-gray-600">Total Customers</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">
            {customers.filter(c => c.phone).length}
          </div>
          <div className="text-sm text-gray-600">With Phone</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">
            {customers.filter(c => c.email).length}
          </div>
          <div className="text-sm text-gray-600">With Email</div>
        </div>
      </div>

      {/* Customer List */}
      <div className="space-y-4">
        {filteredCustomers.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-gray-400 mb-4">
              <Phone className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm ? 'No customers found' : 'No customers yet'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm 
                ? 'Try adjusting your search terms'
                : 'Start by adding your first customer'
              }
            </p>
            {!searchTerm && (
              <Link to="/customers/new" className="btn-primary">
                <Plus className="w-5 h-5 mr-2" />
                Add Your First Customer
              </Link>
            )}
          </div>
        ) : (
          filteredCustomers.map((customer) => (
            <CustomerCard key={customer.id} customer={customer} />
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Customer
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this customer? This action cannot be undone.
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
