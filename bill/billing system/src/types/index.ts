export interface User {
  id: string;
  mobile: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  mobile: string;
  password: string;
}

export interface RegisterCredentials {
  mobile: string;
  password: string;
}

export interface Invoice {
  id: string;
  number: string;
  date: string;
  name: string;
  address: string;
  city: string;
  nameNumber?: string;
  nameDate: string;
  items: InvoiceItem[];
  total: number;
  amountPaid: number;
  payments: Payment[];
  amountInWords: string;
  numberValue: string;
  user_id: string;
  created_at: string;
  updated_at?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  rate: number;
  amount: number;
  invoiceId: string;
}

export interface Payment {
  id: string;
  date: string;
  amount: number;
  method: string;
  invoiceId: string;
}

export interface InvoiceFormData {
  number: string;
  date: string;
  name: string;
  address: string;
  city: string;
  nameNumber: string;
  nameDate: string;
  items: Omit<InvoiceItem, 'id' | 'invoiceId'>[];
  total: number;
  amountPaid: number;
  payments: Omit<Payment, 'id' | 'invoiceId'>[];
  amountInWords: string;
  numberValue: string;
}