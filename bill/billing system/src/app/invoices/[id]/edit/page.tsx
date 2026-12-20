'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import InvoiceForm from '@/components/InvoiceForm';
import { InvoiceFormData } from '@/types';
import { toast } from 'sonner';

export default function EditInvoicePage() {
  const [invoice, setInvoice] = useState<InvoiceFormData | null>(null);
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

  const handleSave = async (data: InvoiceFormData) => {
    const response = await fetch(`/api/invoices/${invoiceId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update invoice');
    }
  };

  const handleCancel = () => {
    router.push(`/invoices/${invoiceId}`);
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

  return <InvoiceForm initialData={invoice} onSave={handleSave} onCancel={handleCancel} isEdit />;
}