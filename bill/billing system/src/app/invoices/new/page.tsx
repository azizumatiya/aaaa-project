'use client';

import { useRouter } from 'next/navigation';
import InvoiceForm from '@/components/InvoiceForm';
import { InvoiceFormData } from '@/types';

export default function NewInvoicePage() {
  const router = useRouter();

  const handleSave = async (data: InvoiceFormData) => {
    const response = await fetch('/api/invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to save invoice');
    }
  };

  const handleCancel = () => {
    router.push('/');
  };

  return <InvoiceForm onSave={handleSave} onCancel={handleCancel} />;
}