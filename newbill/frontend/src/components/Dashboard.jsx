// src/components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InvoiceForm from './InvoiceForm.jsx';
import InvoiceList from './InvoiceList.jsx';
import ViewModal from './ViewModal.jsx';
import EditModal from './EditModal.jsx';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('form');
  const [invoices, setInvoices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('name');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async (searchQuery = '', searchBy = 'name') => {
    setIsLoading(true);
    setError('');

    try {
      let url = '/api/invoices';
      if (searchQuery) {
        url = `/api/invoices/search?${searchBy}=${encodeURIComponent(searchQuery)}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setInvoices(data);
      } else {
        setError(data.error || 'Failed to fetch invoices');
      }
    } catch (error) {
      setError('Error fetching invoices: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
      setIsAuthenticated(false);
      // ✨ Redirect to home page
      navigate('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  // ... rest of the component remains the same

  // ✨ NEW: Add logout handler
  useEffect(() => {
    // Check for logout event or update your logout logic
    const originalFetch = window.fetch;
    window.fetch = function(...args) {
      const [url, options] = args;
      
      // If it's a logout request, redirect to login
      if (url === '/api/logout' || (options && options.method === 'POST' && url.includes('/logout'))) {
        setTimeout(() => {
          navigate('/login');
        }, 100);
      }
      
      return originalFetch.apply(this, args);
    };
  }, []);

  const handleSearch = () => {
    fetchInvoices(searchTerm, searchType);
  };

  const handleReset = () => {
    setSearchTerm('');
    fetchInvoices();
  };

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setShowViewModal(true);
  };

  const handleEditInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setShowEditModal(true);
  };

  const handleDeleteInvoice = async (id) => {
    if (!window.confirm('Are you sure you want to delete this invoice?')) {
      return;
    }

    try {
      const response = await fetch(`/api/invoices/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        fetchInvoices();
      } else {
        setError(data.error || 'Failed to delete invoice');
      }
    } catch (error) {
      setError('Error deleting invoice: ' + error.message);
    }
  };

  const handleDownloadInvoice = (invoice) => {
    window.print();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Invoice Management</h2>
        
        {/* ✨ NEW: Logout Button */}
        <button
          onClick={handleLogout}
          className="btn btn-danger"
        >
          <i className="fas fa-sign-out-alt mr-1"></i>
          Logout
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Search Invoices</h3>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="searchType" className="block text-sm font-medium text-gray-700 mb-1">
              Search By
            </label>
            <select
              id="searchType"
              className="form-control"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="address">Address</option>
            </select>
          </div>
          <div className="flex-2">
            <label htmlFor="searchTerm" className="block text-sm font-medium text-gray-700 mb-1">
              Search Term
            </label>
            <div className="flex gap-2">
              <input
                id="searchTerm"
                type="text"
                className="form-control flex-1"
                placeholder={`Enter ${searchType}`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                onClick={handleSearch}
                className="btn btn-primary"
              >
                <i className="fas fa-search"></i>
              </button>
              <button
                onClick={handleReset}
                className="btn btn-secondary"
              >
                <i className="fas fa-redo"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            className={`px-6 py-3 text-sm font-medium ${
              activeTab === 'form'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-700 hover:text-blue-600'
            }`}
            onClick={() => setActiveTab('form')}
          >
            <i className="fas fa-file-invoice mr-2"></i>
            Create Invoice
          </button>
          <button
            className={`px-6 py-3 text-sm font-medium ${
              activeTab === 'list'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-700 hover:text-blue-600'
            }`}
            onClick={() => setActiveTab('list')}
          >
            <i className="fas fa-list mr-2"></i>
            Invoice List
          </button>
        </div>
        
        <div className="p-6">
          {activeTab === 'form' ? (
            <InvoiceForm onSuccess={fetchInvoices} />
          ) : (
            <InvoiceList
              invoices={invoices}
              isLoading={isLoading}
              error={error}
              onView={handleViewInvoice}
              onEdit={handleEditInvoice}
              onDelete={handleDeleteInvoice}
              onDownload={handleDownloadInvoice}
            />
          )}
        </div>
      </div>

      {showViewModal && (
        <ViewModal
          invoice={selectedInvoice}
          onClose={() => setShowViewModal(false)}
          onDownload={handleDownloadInvoice}
        />
      )}

      {showEditModal && (
        <EditModal
          invoice={selectedInvoice}
          onClose={() => setShowEditModal(false)}
          onSuccess={() => {
            setShowEditModal(false);
            fetchInvoices();
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;