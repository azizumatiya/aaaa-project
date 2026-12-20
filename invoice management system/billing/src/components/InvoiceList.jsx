// src/components/InvoiceList.js
import React from 'react';

const InvoiceList = ({ invoices, isLoading, error, onView, onEdit, onDelete, onDownload }) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading invoices...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700">
        <p>{error}</p>
      </div>
    );
  }

  if (invoices.length === 0) {
    return (
      <div className="text-center py-8">
        <i className="fas fa-file-invoice text-4xl text-gray-400 mb-4"></i>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No invoices found</h3>
        <p className="text-gray-600">Create your first invoice to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table w-full">
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Name</th>
            <th>Address</th>
            <th>Date</th>
            <th>Total (₹)</th>
            <th>Paid (₹)</th>
            <th>Balance (₹)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice._id} className="hover:bg-gray-50">
              <td className="font-medium">{invoice.number}</td>
              <td>{invoice.name}</td>
              <td>{invoice.address}</td>
              <td>{invoice.date}</td>
              <td>₹{invoice.total.toFixed(2)}</td>
              <td>₹{(invoice.amountPaid || 0).toFixed(2)}</td>
              <td className={invoice.total - (invoice.amountPaid || 0) > 0 ? 'text-red-600 font-medium' : 'text-green-600 font-medium'}>
                ₹{(invoice.total - (invoice.amountPaid || 0)).toFixed(2)}
              </td>
              <td>
                <div className="flex gap-1">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => onView(invoice)}
                    title="View"
                  >
                    <i className="fas fa-eye"></i>
                  </button>
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => onEdit(invoice)}
                    title="Edit"
                  >
                    <i className="fas fa-edit"></i>
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(invoice._id)}
                    title="Delete"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => onDownload(invoice)}
                    title="Download"
                  >
                    <i className="fas fa-download"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceList;