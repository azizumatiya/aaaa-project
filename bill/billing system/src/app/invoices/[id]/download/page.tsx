'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Invoice } from '@/types';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function DownloadInvoicePage() {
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

  useEffect(() => {
    if (invoice) {
      generatePrintableInvoice();
    }
  }, [invoice]);

  const generatePrintableInvoice = () => {
    if (!invoice) return;

    const balance = invoice.total - invoice.amountPaid;
    
    const printContent = `
      <div style="font-family: Arial, sans-serif; color: black; width: 100%; max-width: 800px; margin: auto; padding: 10px;">
        <h2 style="color: #4e73df; text-align: center;">SIRAMIK WELDING WORKERS</h2>
        <p style="text-align: center; margin: 0; font-size: 12px;">Opposite Banas Complex, Near Rajasthan Marbal</p>
        <p style="text-align: center; margin: 0; font-size: 12px;">Navavas, Danta, Pin-Code: 385120, B.K</p>
        <p style="text-align: center; margin: 0; font-size: 12px;">Phone: 9428354635</p>
        <p style="text-align: center; margin-bottom: 20px; font-size: 12px;">Email: yourname@gmail.com | www.siramikwelder.com</p>

        <h3 style="text-align: center; margin: 15px 0; font-size: 16px;">INVOICE</h3>

        <div style="display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 12px;">
          <div><strong>Invoice #:</strong> ${invoice.number}</div>
          <div><strong>Date:</strong> ${format(new Date(invoice.date), 'dd MMM yyyy')}</div>
        </div>

        <div style="margin-bottom: 15px; font-size: 12px;">
          <div style="display: flex; justify-content: space-between;">
            <div style="width: 48%;">
              <p><strong>Name:</strong> ${invoice.name}</p>
              <p><strong>Address:</strong> ${invoice.address}</p>
            </div>
            <div style="width: 48%;">
              <p><strong>City:</strong> ${invoice.city}</p>
              <p><strong>Mobile Number:</strong> ${invoice.nameNumber || ''}</p>
            </div>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px; font-size: 12px;">
          <thead style="background: #eee;">
            <tr>
              <th style="border: 1px solid black; padding: 6px;">Description</th>
              <th style="border: 1px solid black; padding: 6px;">Rate (₹)</th>
              <th style="border: 1px solid black; padding: 6px;">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            ${invoice.items.map(item => `
              <tr>
                <td style="border: 1px solid black; padding: 6px;">${item.description}</td>
                <td style="border: 1px solid black; padding: 6px; text-align: right;">₹${item.rate.toFixed(2)}</td>
                <td style="border: 1px solid black; padding: 6px; text-align: right;">₹${item.amount.toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="2" style="text-align: right; font-weight: bold; border: 1px solid black; padding: 6px;">Total</td>
              <td style="border: 1px solid black; padding: 6px;">₹${invoice.total.toFixed(2)}</td>
            </tr>
            <tr>
              <td colspan="2" style="text-align: right; font-weight: bold; border: 1px solid black; padding: 6px;">Paid</td>
              <td style="border: 1px solid black; padding: 6px;">₹${invoice.amountPaid.toFixed(2)}</td>
            </tr>
            <tr>
              <td colspan="2" style="text-align: right; font-weight: bold; border: 1px solid black; padding: 6px;">Balance</td>
              <td style="border: 1px solid black; padding: 6px;">₹${balance.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>

        ${invoice.payments && invoice.payments.length > 0 ? `
          <div style="margin-bottom: 15px;">
            <h5 style="margin-bottom: 8px; font-size: 14px;">Payment History</h5>
            <div style="font-size: 12px;">
              ${invoice.payments.map(payment => `
                <div style="border-bottom: 1px solid black; padding: 5px 0;">
                  ${format(new Date(payment.date), 'dd MMM yyyy')} - ₹${payment.amount.toFixed(2)} (${payment.method})
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <p style="margin-top: 10px; font-size: 12px;"><strong>Amount in words:</strong> ${invoice.amountInWords}</p>
        <p style="font-size: 12px;"><strong>Number value:</strong> ₹${invoice.numberValue}</p>

        <p style="text-align: center; margin-top: 20px; font-style: italic; font-size: 12px;">Thank you for your business!</p>
      </div>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Invoice ${invoice.number}</title>
          <style>
            @media print {
              body { margin: 0; }
            }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
      printWindow.close();
    }

    router.push(`/invoices/${invoiceId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return null;
}