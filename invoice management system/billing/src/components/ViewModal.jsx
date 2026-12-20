// src/components/ViewModal.js
import React, { useState, useEffect } from 'react';

const ViewModal = ({ invoice, onClose, onDownload }) => {
  const [qrcode, setQrcode] = useState(null);

  useEffect(() => {
    if (invoice) {
      // Generate QR code for the invoice
      // This would typically use a QR code library
      // For now, we'll just set a placeholder
      setQrcode('QR_CODE_PLACEHOLDER');
    }
  }, [invoice]);

  if (!invoice) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const formatPaymentDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h3 className="text-xl font-semibold text-gray-800">Invoice Details</h3>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        
        <div className="p-6">
          <div className="mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div className="mb-4 md:mb-0">
                <h4 className="text-lg font-bold text-blue-600">SIRAMIK WELDING WORKERS</h4>
                <p className="text-sm text-gray-600">Opposite Banas Complex, Near Rajasthan Marbal</p>
                <p className="text-sm text-gray-600">Navavas, Danta, Pin-Code: 385120, B.K</p>
                <p className="text-sm text-gray-600">Phone: 9428354635</p>
                <p className="text-sm text-gray-600">Email: yourname@gmail.com | www.siramikwelder.com</p>
              </div>
              
              <div className="text-right">
                <h4 className="text-xl font-bold text-blue-800">INVOICE</h4>
                <p className="text-sm text-gray-600">Invoice #: {invoice.number}</p>
                <p className="text-sm text-gray-600">Date: {formatDate(invoice.date)}</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h5 className="font-semibold text-gray-700 mb-2">Customer Information</h5>
              <div className="bg-gray-50 p-4 rounded">
                <p className="mb-1"><span className="font-medium">Name:</span> {invoice.name}</p>
                <p className="mb-1"><span className="font-medium">Address:</span> {invoice.address}</p>
                <p className="mb-1"><span className="font-medium">City:</span> {invoice.city}</p>
                <p><span className="font-medium">Mobile Number:</span> {invoice.nameNumber || 'N/A'}</p>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold text-gray-700 mb-2">Invoice Details</h5>
              <div className="bg-gray-50 p-4 rounded">
                <p className="mb-1"><span className="font-medium">Invoice Date:</span> {formatDate(invoice.date)}</p>
                <p className="mb-1"><span className="font-medium">Name Date:</span> {invoice.nameDate || 'N/A'}</p>
                <p><span className="font-medium">Number Value:</span> {invoice.numberValue || 'N/A'}</p>
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h5 className="font-semibold text-gray-700 mb-2">Invoice Items</h5>
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Rate (₹)</th>
                    <th>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, index) => (
                    <tr key={index}>
                      <td>{item.description}</td>
                      <td>₹{item.rate.toFixed(2)}</td>
                      <td>₹{item.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan="2" className="text-right font-semibold">Total</td>
                    <td>₹{invoice.total.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colSpan="2" className="text-right font-semibold">Paid</td>
                    <td>₹{(invoice.amountPaid || 0).toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colSpan="2" className="text-right font-semibold">Balance</td>
                    <td className={invoice.total - (invoice.amountPaid || 0) > 0 ? 'text-red-600 font-semibold' : 'text-green-600 font-semibold'}>
                      ₹{(invoice.total - (invoice.amountPaid || 0)).toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h5 className="font-semibold text-gray-700 mb-2">Payment History</h5>
              <div className="bg-gray-50 p-4 rounded max-h-48 overflow-y-auto">
                {(!invoice.payments || invoice.payments.length === 0) ? (
                  <p className="text-gray-500 text-center">No payments recorded</p>
                ) : (
                  <div className="space-y-2">
                    {invoice.payments.map((payment, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-white rounded">
                        <div>
                          <div className="text-sm font-medium">{formatPaymentDate(payment.date)}</div>
                          <div className="text-xs text-gray-500">{payment.method}</div>
                        </div>
                        <div className="font-medium">₹{payment.amount.toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold text-gray-700 mb-2">Amount in Words</h5>
              <div className="bg-gray-50 p-4 rounded">
                <p>{invoice.amountInWords || 'N/A'}</p>
              </div>
            </div>
          </div>
          
          {qrcode && (
            <div className="flex justify-center mb-6">
              <div className="bg-white p-4 border border-gray-200 rounded">
                <div className="w-32 h-32 bg-gray-200 flex items-center justify-center">
                  <span className="text-xs text-gray-500">QR Code</span>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex justify-end gap-2">
            <button
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
            <button
              className="btn btn-success"
              onClick={() => onDownload(invoice)}
            >
              <i className="fas fa-download mr-1"></i>
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewModal;