// src/components/PrintInvoice.js
import React from 'react';

const PrintInvoice = ({ invoice }) => {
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
    <div className="print-invoice bg-white p-8" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div className="mb-4 md:mb-0">
            <h2 className="text-2xl font-bold text-blue-600 mb-2">SIRAMIK WELDING WORKERS</h2>
            <p className="text-sm text-gray-600">Opposite Banas Complex, Near Rajasthan Marbal</p>
            <p className="text-sm text-gray-600">Navavas, Danta, Pin-Code: 385120, B.K</p>
            <p className="text-sm text-gray-600">Phone: 9428354635</p>
            <p className="text-sm text-gray-600">Email: yourname@gmail.com | www.siramikwelder.com</p>
          </div>
          
          <div className="text-right">
            <h2 className="text-2xl font-bold text-blue-800 mb-2">INVOICE</h2>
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
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left bg-gray-100">Description</th>
              <th className="border border-gray-300 px-4 py-2 text-right bg-gray-100">Rate (₹)</th>
              <th className="border border-gray-300 px-4 py-2 text-right bg-gray-100">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={index}>
                <td className="border border-gray-300 px-4 py-2">{item.description}</td>
                <td className="border border-gray-300 px-4 py-2 text-right">₹{item.rate.toFixed(2)}</td>
                <td className="border border-gray-300 px-4 py-2 text-right">₹{item.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="2" className="border border-gray-300 px-4 py-2 text-right font-semibold bg-gray-100">Total</td>
              <td className="border border-gray-300 px-4 py-2 text-right font-semibold bg-gray-100">₹{invoice.total.toFixed(2)}</td>
            </tr>
            <tr>
              <td colSpan="2" className="border border-gray-300 px-4 py-2 text-right font-semibold bg-gray-100">Paid</td>
              <td className="border border-gray-300 px-4 py-2 text-right font-semibold bg-gray-100">₹{(invoice.amountPaid || 0).toFixed(2)}</td>
            </tr>
            <tr>
              <td colSpan="2" className="border border-gray-300 px-4 py-2 text-right font-semibold bg-gray-100">Balance</td>
              <td className={`border border-gray-300 px-4 py-2 text-right font-semibold bg-gray-100 ${invoice.total - (invoice.amountPaid || 0) > 0 ? 'text-red-600' : 'text-green-600'}`}>
                ₹{(invoice.total - (invoice.amountPaid || 0)).toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h5 className="font-semibold text-gray-700 mb-2">Payment History</h5>
          <div className="bg-gray-50 p-4 rounded">
            {(!invoice.payments || invoice.payments.length === 0) ? (
              <p className="text-gray-500 text-center">No payments recorded</p>
            ) : (
              <div className="space-y-2">
                {invoice.payments.map((payment, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-white rounded border border-gray-200">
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
      
      <div className="text-center mt-8">
        <p className="text-gray-600 italic">Thank you for your business!</p>
      </div>
    </div>
  );
};

export default PrintInvoice;