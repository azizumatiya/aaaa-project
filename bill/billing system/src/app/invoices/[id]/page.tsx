'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Invoice } from '@/types';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function InvoiceDetailPage() {
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const router = useRouter();
  const invoiceId = params.id as string;

  useEffect(() => {
    fetchInvoice();
  }, [invoiceId]);

  const fetchInvoice = async () => {
    try {
      const response = await fetch(`/api/invoices/${invoiceId}`);
      if (response.ok) {
        const data = await response.json();
        setInvoice(data);
      } else {
        toast.error('Invoice not found');
        router.push('/');
      }
    } catch (error) {
      toast.error('Failed to fetch invoice');
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    router.push(`/invoices/${invoiceId}/edit`);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this invoice?')) return;

    try {
      const response = await fetch(`/api/invoices/${invoiceId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        toast.success('Invoice deleted successfully');
        router.push('/');
      } else {
        toast.error('Failed to delete invoice');
      }
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const handleDownload = () => {
    router.push(`/invoices/${invoiceId}/download`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!invoice) {
    return null;
  }

  const balance = invoice.total - invoice.amountPaid;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-blue-800">
                <i className="fas fa-file-invoice mr-2"></i>Invoice Details
              </h1>
              <p className="text-gray-600">SIRAMIK WELDING WORKERS</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Invoice #: {invoice.number}</p>
              <p className="text-sm text-gray-600">Date: {format(new Date(invoice.date), 'dd MMM yyyy')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-medium">{invoice.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="font-medium">{invoice.address}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">City</p>
                  <p className="font-medium">{invoice.city}</p>
                </div>
                {invoice.nameNumber && (
                  <div>
                    <p className="text-sm text-gray-600">Mobile Number</p>
                    <p className="font-medium">{invoice.nameNumber}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Total:</span>
                  <span className="font-bold">₹{invoice.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Paid:</span>
                  <span className="font-bold text-green-600">₹{invoice.amountPaid.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Balance:</span>
                  <span className={`font-bold ${balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    ₹{balance.toFixed(2)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Invoice Items</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Rate (₹)</TableHead>
                    <TableHead className="text-right">Amount (₹)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoice.items.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item.description}</TableCell>
                      <TableCell className="text-right">₹{item.rate.toFixed(2)}</TableCell>
                      <TableCell className="text-right">₹{item.amount.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {invoice.payments && invoice.payments.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {invoice.payments.map((payment, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium">{format(new Date(payment.date), 'dd MMM yyyy')}</p>
                        <p className="text-sm text-gray-600">{payment.method}</p>
                      </div>
                      <span className="font-bold">₹{payment.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Amount in words</p>
                  <p className="font-medium">{invoice.amountInWords}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Number value</p>
                  <p className="font-medium">₹{invoice.numberValue}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => router.push('/')}>
              <i className="fas fa-arrow-left mr-2"></i>Back to Dashboard
            </Button>
            <div className="space-x-2">
              <Button variant="outline" onClick={handleEdit}>
                <i className="fas fa-edit mr-2"></i>Edit
              </Button>
              <Button variant="outline" onClick={handleDownload}>
                <i className="fas fa-download mr-2"></i>Download
              </Button>
              <Button variant="destructive" onClick={handleDelete}>
                <i className="fas fa-trash mr-2"></i>Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}