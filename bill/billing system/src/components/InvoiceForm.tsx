'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { InvoiceItem, Payment, InvoiceFormData } from '@/types';
import { toast } from 'sonner';
import { format } from 'date-fns';

const invoiceSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  nameNumber: z.string().optional(),
});

type InvoiceFormDataSchema = z.infer<typeof invoiceSchema>;

interface InvoiceFormProps {
  initialData?: InvoiceFormData;
  onSave: (data: InvoiceFormData) => Promise<void>;
  onCancel: () => void;
  isEdit?: boolean;
}

export default function InvoiceForm({ initialData, onSave, onCancel, isEdit = false }: InvoiceFormProps) {
  const [items, setItems] = useState<Omit<InvoiceItem, 'id' | 'invoiceId'>[]>(initialData?.items || [{ description: '', rate: 0, amount: 0 }]);
  const [payments, setPayments] = useState<Omit<Payment, 'id' | 'invoiceId'>[]>(initialData?.payments || []);
  const [invoiceNumber, setInvoiceNumber] = useState(initialData?.number || '');
  const [invoiceDate, setInvoiceDate] = useState(initialData?.date || format(new Date(), 'dd MMMM yyyy'));
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentDate, setPaymentDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [nameDate, setNameDate] = useState({
    month: new Date().getMonth(),
    day: new Date().getDate(),
    year: new Date().getFullYear()
  });

  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<InvoiceFormDataSchema>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      name: initialData?.name || '',
      address: initialData?.address || '',
      city: initialData?.city || '',
      nameNumber: initialData?.nameNumber || '',
    },
  });

  const watchedValues = watch();

  useEffect(() => {
    if (!isEdit) {
      fetchInvoiceNumber();
    }
  }, [isEdit]);

  const fetchInvoiceNumber = async () => {
    try {
      const response = await fetch('/api/invoice-number');
      const data = await response.json();
      setInvoiceNumber(data.number);
    } catch (error) {
      toast.error('Failed to fetch invoice number');
    }
  };

  const addItem = () => {
    setItems([...items, { description: '', rate: 0, amount: 0 }]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      const newItems = items.filter((_, i) => i !== index);
      setItems(newItems);
    }
  };

  const updateItem = (index: number, field: keyof Omit<InvoiceItem, 'id' | 'invoiceId'>, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    if (field === 'rate') {
      newItems[index].amount = Number(value);
    }
    
    setItems(newItems);
  };

  const addPayment = () => {
    const amount = parseFloat(paymentAmount);
    if (amount > 0) {
      const total = items.reduce((sum, item) => sum + item.amount, 0);
      const paid = payments.reduce((sum, p) => sum + p.amount, 0);
      
      if (amount + paid > total) {
        toast.error('Payment cannot exceed total invoice amount');
        return;
      }

      const newPayment: Omit<Payment, 'id' | 'invoiceId'> = {
        date: paymentDate,
        amount,
        method: paymentMethod,
      };

      setPayments([...payments, newPayment]);
      setPaymentAmount('');
      setPaymentDate(format(new Date(), 'yyyy-MM-dd'));
      setPaymentMethod('Cash');
    }
  };

  const removePayment = (index: number) => {
    const newPayments = payments.filter((_, i) => i !== index);
    setPayments(newPayments);
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + item.amount, 0);
  };

  const calculatePaid = () => {
    return payments.reduce((sum, payment) => sum + payment.amount, 0);
  };

  const calculateBalance = () => {
    return calculateTotal() - calculatePaid();
  };

  const numberToWords = (num: number): string => {
    const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    if (num === 0) return 'Zero Rupees';

    function numToWords(n: number): string {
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

  const updateNameDate = (field: 'month' | 'day' | 'year', value: number) => {
    const newDate = { ...nameDate, [field]: value };
    setNameDate(newDate);
    
    if (newDate.day && newDate.month >= 0 && newDate.year) {
      const dt = new Date(newDate.year, newDate.month, newDate.day);
      if (!isNaN(dt.getTime())) {
        setInvoiceDate(format(dt, 'dd MMMM yyyy'));
      }
    }
  };

  const onSubmit = async (data: InvoiceFormDataSchema) => {
    const total = calculateTotal();
    const paid = calculatePaid();
    const balance = calculateBalance();

    const invoiceData: InvoiceFormData = {
      number: invoiceNumber,
      date: invoiceDate,
      name: data.name,
      address: data.address,
      city: data.city,
      nameNumber: data.nameNumber || '',
      nameDate: invoiceDate,
      items: items.filter(item => item.description || item.rate > 0),
      total,
      amountPaid: paid,
      payments,
      amountInWords: numberToWords(total),
      numberValue: total.toFixed(2),
    };

    try {
      await onSave(invoiceData);
      toast.success(`Invoice ${isEdit ? 'updated' : 'saved'} successfully!`);
      router.push('/');
    } catch (error) {
      toast.error(`Failed to ${isEdit ? 'update' : 'save'} invoice`);
    }
  };

  const total = calculateTotal();
  const paid = calculatePaid();
  const balance = calculateBalance();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-blue-800">
                <i className="fas fa-file-invoice mr-2"></i>
                {isEdit ? 'Edit Invoice' : 'Create New Invoice'}
              </h1>
              <p className="text-gray-600">SIRAMIK WELDING WORKERS</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Invoice #: {invoiceNumber}</p>
              <p className="text-sm text-gray-600">Date: {invoiceDate}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    {...register('name')}
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
                </div>

                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Textarea
                    id="address"
                    rows={2}
                    {...register('address')}
                    className={errors.address ? 'border-red-500' : ''}
                  />
                  {errors.address && <p className="text-sm text-red-500">{errors.address.message}</p>}
                </div>

                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    {...register('city')}
                    className={errors.city ? 'border-red-500' : ''}
                  />
                  {errors.city && <p className="text-sm text-red-500">{errors.city.message}</p>}
                </div>

                <div>
                  <Label htmlFor="nameNumber">Mobile Number</Label>
                  <Input
                    id="nameNumber"
                    type="tel"
                    {...register('nameNumber')}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Date</Label>
                  <div className="flex gap-2">
                    <Select
                      value={nameDate.month.toString()}
                      onValueChange={(value) => updateNameDate('month', parseInt(value))}
                    >
                      <SelectTrigger className="flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => (
                          <SelectItem key={i} value={i.toString()}>
                            {format(new Date(2000, i, 1), 'MMMM')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      type="number"
                      placeholder="Day"
                      min="1"
                      max="31"
                      value={nameDate.day}
                      onChange={(e) => updateNameDate('day', parseInt(e.target.value) || 0)}
                      className="w-20"
                    />
                    <Input
                      type="number"
                      placeholder="Year"
                      min="1900"
                      max="2100"
                      value={nameDate.year}
                      onChange={(e) => updateNameDate('year', parseInt(e.target.value) || 0)}
                      className="w-24"
                    />
                  </div>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  Invoice Items
                  <Button type="button" onClick={addItem} size="sm">
                    <i className="fas fa-plus mr-2"></i>Add Item
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Rate (₹)</TableHead>
                      <TableHead className="text-right">Amount (₹)</TableHead>
                      <TableHead className="text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Input
                            value={item.description}
                            onChange={(e) => updateItem(index, 'description', e.target.value)}
                            placeholder="Item description"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.rate}
                            onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                            className="text-right"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={item.amount}
                            readOnly
                            className="text-right bg-gray-50"
                          />
                        </TableCell>
                        <TableCell>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => removeItem(index)}
                            disabled={items.length === 1}
                          >
                            <i className="fas fa-trash"></i>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Record Payment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="paymentAmount">Amount</Label>
                    <Input
                      id="paymentAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <Label htmlFor="paymentDate">Date</Label>
                    <Input
                      id="paymentDate"
                      type="date"
                      value={paymentDate}
                      onChange={(e) => setPaymentDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="paymentMethod">Method</Label>
                    <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cash">Cash</SelectItem>
                        <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                        <SelectItem value="Credit Card">Credit Card</SelectItem>
                        <SelectItem value="Check">Check</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="button" onClick={addPayment} className="w-full">
                    <i className="fas fa-money-bill-wave mr-2"></i>Record Payment
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="max-h-48 overflow-y-auto">
                    {payments.length === 0 ? (
                      <p className="text-center text-gray-500 py-4">No payments recorded</p>
                    ) : (
                      <div className="space-y-2">
                        {payments.map((payment, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                            <div>
                              <p className="text-sm font-medium">{format(new Date(payment.date), 'dd MMM yyyy')}</p>
                              <p className="text-xs text-gray-600">{payment.method}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">₹{payment.amount.toFixed(2)}</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removePayment(index)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <i className="fas fa-times"></i>
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="amountInWords">Amount in words</Label>
                    <Textarea
                      id="amountInWords"
                      value={numberToWords(total)}
                      readOnly
                      rows={2}
                      className="bg-gray-50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="numberValue">Number value</Label>
                    <Input
                      id="numberValue"
                      value={total.toFixed(2)}
                      readOnly
                      className="bg-gray-50"
                    />
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Total:</span>
                    <span className="font-bold">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Paid:</span>
                    <span className="font-bold text-green-600">₹{paid.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Balance:</span>
                    <span className={`font-bold ${balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      ₹{balance.toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <div className="space-x-2">
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  <i className="fas fa-save mr-2"></i>
                  {isEdit ? 'Update Invoice' : 'Save Invoice'}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}