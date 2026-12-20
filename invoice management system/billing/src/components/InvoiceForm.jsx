// src/components/InvoiceForm.js
import React, { useState, useEffect } from 'react';
import { useQuery } from "@tanstack/react-query";


const InvoiceForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerAddress: '',
    customerCity: '',
    nameNumber: '',
    nameMonth: new Date().getMonth(),
    nameDay: new Date().getDate(),
    nameYear: new Date().getFullYear(),
    items: [{ description: '', rate: 0 }],
    payments: [],
    paymentAmount: '',
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'Cash'
  });
  
  const [total, setTotal] = useState(0);
  const [amountPaid, setAmountPaid] = useState(0);
  const [balance, setBalance] = useState(0);
  const [amountInWords, setAmountInWords] = useState('');
  const [numberValue, setNumberValue] = useState('0.00');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const { data: invoiceNumberData } = useQuery(
    'invoiceNumber',
    () => fetch('/api/invoice-number').then(res => res.json()),
    { staleTime: 0 }
  );
  
  const invoiceNumber = invoiceNumberData?.number || 'G2FEE001';
  
  useEffect(() => {
    calculateTotals();
  }, [formData.items, formData.payments]);
  
  const calculateTotals = () => {
    const itemsTotal = formData.items.reduce((sum, item) => sum + parseFloat(item.rate || 0), 0);
    const paymentsTotal = formData.payments.reduce((sum, payment) => sum + parseFloat(payment.amount || 0), 0);
    
    setTotal(itemsTotal);
    setAmountPaid(paymentsTotal);
    setBalance(itemsTotal - paymentsTotal);
    setNumberValue(itemsTotal.toFixed(2));
    setAmountInWords(numberToWords(itemsTotal));
  };
  
  const numberToWords = (num) => {
    const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    if (num === 0) return 'Zero Rupees';

    function numToWords(n) {
      if (n < 20) return a[n];
      if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? ' ' + a[n % 10] : '');
      if (n < 1000) return a[Math.floor(n / 100)] + ' Hundred ' + (n % 100 ? numToWords(n % 100) : '');
      if (n < 100000) return numToWords(Math.floor(n / 1000)) + ' Thousand ' + (n % 1000 ? numToWords(n % 1000) : '');
      if (n < 10000000) return numToWords(Math.floor(n / 100000)) + ' Lakh ' + (n % 100000 ? numToWords(n % 100000) : '');
      return numToWords(Math.floor(n / 10000000)) + ' Crore ' + (n % 10000000 ? numToWords(n % 10000000) : '');
    }

    const n = Math.floor(num);
    const decimalPart = Math.round((num - n) * 100);
    let words = numToWords(n) + ' Rupees';
    if (decimalPart > 0) {
      words += ' and ' + numToWords(decimalPart) + ' Paise';
    }
    return words.trim();
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData(prev => ({ ...prev, items: newItems }));
  };
  
  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { description: '', rate: 0 }]
    }));
  };
  
  const removeItem = (index) => {
    if (formData.items.length > 1) {
      const newItems = [...formData.items];
      newItems.splice(index, 1);
      setFormData(prev => ({ ...prev, items: newItems }));
    }
  };
  
  const recordPayment = () => {
    if (!formData.paymentAmount || parseFloat(formData.paymentAmount) <= 0) {
      setError('Please enter a valid payment amount');
      return;
    }
    
    if (parseFloat(formData.paymentAmount) > balance) {
      setError('Payment cannot exceed balance amount');
      return;
    }
    
    const newPayment = {
      date: formData.paymentDate,
      amount: parseFloat(formData.paymentAmount),
      method: formData.paymentMethod
    };
    
    setFormData(prev => ({
      ...prev,
      payments: [...prev.payments, newPayment],
      paymentAmount: '',
      paymentDate: new Date().toISOString().split('T')[0]
    }));
    
    setError('');
  };
  
  const removePayment = (index) => {
    const newPayments = [...formData.payments];
    newPayments.splice(index, 1);
    setFormData(prev => ({ ...prev, payments: newPayments }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const nameDate = `${formData.nameDay} ${months[formData.nameMonth]}, ${formData.nameYear}`;
      
      const invoiceData = {
        number: invoiceNumber,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        name: formData.customerName,
        address: formData.customerAddress,
        city: formData.customerCity,
        nameNumber: formData.nameNumber,
        nameDate: nameDate,
        items: formData.items.map(item => ({
          description: item.description,
          rate: parseFloat(item.rate) || 0,
          amount: parseFloat(item.rate) || 0
        })),
        total: total,
        amountPaid: amountPaid,
        payments: formData.payments,
        amountInWords: amountInWords,
        numberValue: numberValue
      };
      
      const response = await fetch('/api/invoices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(invoiceData),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Reset form
        setFormData({
          customerName: '',
          customerAddress: '',
          customerCity: '',
          nameNumber: '',
          nameMonth: new Date().getMonth(),
          nameDay: new Date().getDate(),
          nameYear: new Date().getFullYear(),
          items: [{ description: '', rate: 0 }],
          payments: [],
          paymentAmount: '',
          paymentDate: new Date().toISOString().split('T')[0],
          paymentMethod: 'Cash'
        });
        
        if (onSuccess) {
          onSuccess();
        }
        
        alert('Invoice saved successfully!');
      } else {
        setError(data.error || 'Failed to save invoice');
      }
    } catch (error) {
      setError('Error saving invoice: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const formatDate = () => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${formData.nameDay} ${months[formData.nameMonth]}, ${formData.nameYear}`;
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Create Invoice</h3>
        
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
            <p className="text-sm text-gray-600">Invoice #: {invoiceNumber}</p>
            <p className="text-sm text-gray-600">Date: {formatDate()}</p>
          </div>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 text-red-700">
          <p>{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="customerName"
              name="customerName"
              className="form-control"
              required
              value={formData.customerName}
              onChange={handleInputChange}
            />
          </div>
          
          <div>
            <label htmlFor="nameNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number
            </label>
            <input
              type="text"
              id="nameNumber"
              name="nameNumber"
              className="form-control"
              value={formData.nameNumber}
              onChange={handleInputChange}
            />
          </div>
          
          <div>
            <label htmlFor="customerAddress" className="block text-sm font-medium text-gray-700 mb-1">
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              id="customerAddress"
              name="customerAddress"
              className="form-control"
              rows="2"
              required
              value={formData.customerAddress}
              onChange={handleInputChange}
            />
          </div>
          
          <div>
            <label htmlFor="customerCity" className="block text-sm font-medium text-gray-700 mb-1">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="customerCity"
              name="customerCity"
              className="form-control"
              required
              value={formData.customerCity}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <div className="flex gap-2">
              <select
                name="nameMonth"
                className="form-control"
                value={formData.nameMonth}
                onChange={handleInputChange}
              >
                <option value="0">January</option>
                <option value="1">February</option>
                <option value="2">March</option>
                <option value="3">April</option>
                <option value="4">May</option>
                <option value="5">June</option>
                <option value="6">July</option>
                <option value="7">August</option>
                <option value="8">September</option>
                <option value="9">October</option>
                <option value="10">November</option>
                <option value="11">December</option>
              </select>
              <input
                type="number"
                name="nameDay"
                className="form-control"
                placeholder="Day"
                min="1"
                max="31"
                value={formData.nameDay}
                onChange={handleInputChange}
              />
              <input
                type="number"
                name="nameYear"
                className="form-control"
                placeholder="Year"
                min="1900"
                max="2100"
                value={formData.nameYear}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
        
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Invoice Items</h4>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Rate (₹)</th>
                  <th>Amount (₹)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {formData.items.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Item description"
                        value={item.description}
                        onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={item.rate}
                        onChange={(e) => handleItemChange(index, 'rate', e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        readOnly
                        value={parseFloat(item.rate || 0).toFixed(2)}
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => removeItem(index)}
                        disabled={formData.items.length === 1}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="2" className="text-right font-semibold">Total</td>
                  <td>₹{total.toFixed(2)}</td>
                  <td></td>
                </tr>
                <tr>
                  <td colSpan="2" className="text-right font-semibold">Paid</td>
                  <td>₹{amountPaid.toFixed(2)}</td>
                  <td></td>
                </tr>
                <tr>
                  <td colSpan="2" className="text-right font-semibold">Balance</td>
                  <td>₹{balance.toFixed(2)}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
          <button
            type="button"
            className="btn btn-primary mt-2"
            onClick={addItem}
          >
            <i className="fas fa-plus mr-1"></i>
            Add Item
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="card">
            <div className="card-header">
              <h5 className="text-lg font-semibold text-gray-800">Record Payment</h5>
            </div>
            <div className="card-body">
              <div className="mb-4">
                <label htmlFor="paymentAmount" className="block text-sm font-medium text-gray-700 mb-1">
                  Amount
                </label>
                <input
                  type="number"
                  id="paymentAmount"
                  name="paymentAmount"
                  className="form-control"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.paymentAmount}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700 mb-1">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  id="paymentDate"
                  name="paymentDate"
                  className="form-control"
                  required
                  value={formData.paymentDate}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700 mb-1">
                  Method
                </label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  className="form-control"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                >
                  <option value="Cash">Cash</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Check">Check</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <button
                type="button"
                className="btn btn-success w-full"
                onClick={recordPayment}
              >
                <i className="fas fa-money-bill-wave mr-1"></i>
                Record Payment
              </button>
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <h5 className="text-lg font-semibold text-gray-800">Payment History</h5>
            </div>
            <div className="card-body max-h-48 overflow-y-auto">
              {formData.payments.length === 0 ? (
                <p className="text-gray-500 text-center">No payments recorded</p>
              ) : (
                <div className="space-y-2">
                  {formData.payments.map((payment, index) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <div>
                        <div className="text-sm font-medium">{new Date(payment.date).toLocaleDateString('en-IN')}</div>
                        <div className="text-xs text-gray-500">{payment.method}</div>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium">₹{payment.amount.toFixed(2)}</span>
                        <button
                          type="button"
                          className="ml-2 text-red-500 hover:text-red-700"
                          onClick={() => removePayment(index)}
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="amountInWords" className="block text-sm font-medium text-gray-700 mb-1">
              Amount in words
            </label>
            <textarea
              id="amountInWords"
              className="form-control"
              rows="2"
              readOnly
              value={amountInWords}
            />
          </div>
          <div>
            <label htmlFor="numberValue" className="block text-sm font-medium text-gray-700 mb-1">
              Number value
            </label>
            <input
              type="text"
              id="numberValue"
              className="form-control"
              readOnly
              value={numberValue}
            />
          </div>
        </div>
        
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            <i className="fas fa-print mr-1"></i>
            Print Invoice
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Saving...
              </>
            ) : (
              <>
                <i className="fas fa-save mr-1"></i>
                Save Invoice
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InvoiceForm;