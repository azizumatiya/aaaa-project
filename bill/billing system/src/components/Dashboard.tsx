'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { Invoice } from '@/types';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function Dashboard() {
  const { user, logout, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'name' | 'address'>('name');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }
    
    if (isAuthenticated) {
      fetchInvoices();
    }
  }, [isAuthenticated, isLoading, router]);

  const fetchInvoices = async () => {
    try {
      const response = await fetch('/api/invoices');
      if (response.ok) {
        const data = await response.json();
        setInvoices(data);
      }
    } catch (error) {
      toast.error('Failed to fetch invoices');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchInvoices();
      return;
    }

    try {
      const response = await fetch(`/api/invoices/search?${searchType}=${encodeURIComponent(searchTerm)}`);
      if (response.ok) {
        const data = await response.json();
        setInvoices(data);
      }
    } catch (error) {
      toast.error('Search failed');
    }
  };

  const resetSearch = () => {
    setSearchTerm('');
    fetchInvoices();
  };

  const deleteInvoice = async (id: string) => {
    if (!confirm('Are you sure you want to delete this invoice?')) return;

    try {
      const response = await fetch(`/api/invoices/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        toast.success('Invoice deleted successfully');
        fetchInvoices();
      } else {
        toast.error('Failed to delete invoice');
      }
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const viewInvoice = (id: string) => {
    router.push(`/invoices/${id}`);
  };

  const editInvoice = (id: string) => {
    router.push(`/invoices/${id}/edit`);
  };

  const downloadInvoice = (id: string) => {
    router.push(`/invoices/${id}/download`);
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-800">
              <i className="fas fa-tools mr-2"></i>SIRAMIK WELDING WORKERS
            </h1>
            <p className="text-gray-600 mt-1">Professional Invoice Management System</p>
          </div>
          <Button onClick={logout} variant="destructive">
            <i className="fas fa-sign-out-alt mr-2"></i>Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white shadow-lg">
            <CardHeader className="bg-blue-600 text-white">
              <CardTitle className="text-lg">Total Invoices</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-3xl font-bold text-blue-600">{invoices.length}</p>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-lg">
            <CardHeader className="bg-green-600 text-white">
              <CardTitle className="text-lg">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-3xl font-bold text-green-600">
                ₹{invoices.reduce((sum, inv) => sum + inv.total, 0).toFixed(2)}
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-lg">
            <CardHeader className="bg-orange-600 text-white">
              <CardTitle className="text-lg">Pending Payments</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-3xl font-bold text-orange-600">
                ₹{invoices.reduce((sum, inv) => sum + (inv.total - inv.amountPaid), 0).toFixed(2)}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white shadow-lg mb-8">
          <CardHeader className="bg-blue-600 text-white">
            <CardTitle className="text-xl">
              <i className="fas fa-search mr-2"></i>Search Invoices
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <select
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value as 'name' | 'address')}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="name">Search by Name</option>
                  <option value="address">Search by Address</option>
                </select>
              </div>
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder={`Enter ${searchType}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSearch} className="bg-blue-600 hover:bg-blue-700">
                  <i className="fas fa-search mr-2"></i>Search
                </Button>
                <Button onClick={resetSearch} variant="outline">
                  <i className="fas fa-sync-alt mr-2"></i>Reset
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-lg">
          <CardHeader className="bg-blue-600 text-white flex justify-between items-center">
            <CardTitle className="text-xl">
              <i className="fas fa-list mr-2"></i>Saved Invoices
            </CardTitle>
            <Button onClick={() => router.push('/invoices/new')} className="bg-green-600 hover:bg-green-700">
              <i className="fas fa-plus mr-2"></i>New Invoice
            </Button>
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2 text-left">Invoice #</th>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Address</th>
                    <th className="px-4 py-2 text-left">Date</th>
                    <th className="px-4 py-2 text-right">Total (₹)</th>
                    <th className="px-4 py-2 text-right">Paid (₹)</th>
                    <th className="px-4 py-2 text-right">Balance (₹)</th>
                    <th className="px-4 py-2 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                        No invoices found
                      </td>
                    </tr>
                  ) : (
                    invoices.map((invoice) => {
                      const balance = invoice.total - invoice.amountPaid;
                      return (
                        <tr key={invoice._id} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-2 font-medium">{invoice.number}</td>
                          <td className="px-4 py-2">{invoice.name}</td>
                          <td className="px-4 py-2">{invoice.address}</td>
                          <td className="px-4 py-2">{format(new Date(invoice.date), 'dd MMM yyyy')}</td>
                          <td className="px-4 py-2 text-right">₹{invoice.total.toFixed(2)}</td>
                          <td className="px-4 py-2 text-right">₹{invoice.amountPaid.toFixed(2)}</td>
                          <td className={`px-4 py-2 text-right font-medium ${balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                            ₹{balance.toFixed(2)}
                          </td>
                          <td className="px-4 py-2">
                            <div className="flex justify-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => viewInvoice(invoice._id)}
                                className="text-blue-600 border-blue-600 hover:bg-blue-50"
                              >
                                <i className="fas fa-eye"></i>
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => editInvoice(invoice._id)}
                                className="text-yellow-600 border-yellow-600 hover:bg-yellow-50"
                              >
                                <i className="fas fa-edit"></i>
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => deleteInvoice(invoice._id)}
                                className="text-red-600 border-red-600 hover:bg-red-50"
                              >
                                <i className="fas fa-trash"></i>
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => downloadInvoice(invoice._id)}
                                className="text-green-600 border-green-600 hover:bg-green-50"
                              >
                                <i className="fas fa-download"></i>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}