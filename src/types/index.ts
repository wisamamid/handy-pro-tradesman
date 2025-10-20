// Core data models for Handy Pro
export interface Customer {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  customerId: string;
  customer?: Customer;
  description?: string;
  status: ProjectStatus;
  revenue: number;
  expenses: number;
  profit: number;
  startDate?: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Invoice {
  id: string;
  projectId: string;
  project?: Project;
  customerId: string;
  customer?: Customer;
  invoiceNumber: string;
  lineItems: LineItem[];
  subtotal: number;
  tax: number;
  total: number;
  dueDate: Date;
  status: InvoiceStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Quote {
  id: string;
  projectId: string;
  project?: Project;
  customerId: string;
  customer?: Customer;
  quoteNumber: string;
  lineItems: LineItem[];
  subtotal: number;
  tax: number;
  total: number;
  validUntil: Date;
  status: QuoteStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Expense {
  id: string;
  projectId: string;
  project?: Project;
  description: string;
  category: ExpenseCategory;
  amount: number;
  date: Date;
  receipt?: string; // Base64 image or file path
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  invoiceId: string;
  invoice?: Invoice;
  amount: number;
  method: PaymentMethod;
  date: Date;
  reference?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

// Enums
export enum ProjectType {
  CARPENTRY = 'carpentry',
  PAINTING = 'painting',
  ELECTRICAL = 'electrical',
  PLUMBING = 'plumbing',
  GENERAL = 'general',
  OTHER = 'other'
}

export enum ProjectStatus {
  QUOTE = 'quote',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  ON_HOLD = 'on_hold',
  CANCELLED = 'cancelled'
}

export enum InvoiceStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  PAID = 'paid',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled'
}

export enum QuoteStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  ACCEPTED = 'accepted',
  DECLINED = 'declined',
  EXPIRED = 'expired'
}

export enum ExpenseCategory {
  MATERIALS = 'materials',
  LABOR = 'labor',
  TRANSPORT = 'transport',
  EQUIPMENT = 'equipment',
  MISC = 'misc'
}

export enum PaymentMethod {
  CASH = 'cash',
  BANK_TRANSFER = 'bank_transfer',
  CHECK = 'check',
  CARD = 'card',
  OTHER = 'other'
}

// Dashboard data types
export interface DashboardStats {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  activeProjects: number;
  unpaidInvoices: number;
  overdueInvoices: number;
  totalCustomers: number;
}

export interface ChartData {
  revenueByType: { type: ProjectType; amount: number }[];
  topCustomers: { customer: Customer; revenue: number }[];
  profitTrend: { month: string; profit: number }[];
}
