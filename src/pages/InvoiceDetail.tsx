import React from 'react';
import { useParams } from 'react-router-dom';
import { useAppStore } from '../store';

export const InvoiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getInvoice } = useAppStore();
  const invoice = getInvoice(id!);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Invoice Detail</h1>
        <p className="text-gray-600">Invoice ID: {id}</p>
        {invoice && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p><strong>Invoice Number:</strong> {invoice.invoiceNumber}</p>
            <p><strong>Total:</strong> ${invoice.total}</p>
            <p><strong>Status:</strong> {invoice.status}</p>
          </div>
        )}
      </div>
    </div>
  );
};
