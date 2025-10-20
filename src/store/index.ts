import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  Customer, 
  Project, 
  Invoice, 
  Quote, 
  Expense, 
  Payment, 
  DashboardStats,
  ChartData,
  ProjectType,
  ProjectStatus,
  InvoiceStatus,
  QuoteStatus,
  ExpenseCategory,
  PaymentMethod
} from '../types';

interface AppState {
  // Data
  customers: Customer[];
  projects: Project[];
  invoices: Invoice[];
  quotes: Quote[];
  expenses: Expense[];
  payments: Payment[];
  
  // UI State
  isLoading: boolean;
  error: string | null;
  
  // Actions
  // Customer actions
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  getCustomer: (id: string) => Customer | undefined;
  
  // Project actions
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  getProject: (id: string) => Project | undefined;
  
  // Invoice actions
  addInvoice: (invoice: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateInvoice: (id: string, updates: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  getInvoice: (id: string) => Invoice | undefined;
  
  // Quote actions
  addQuote: (quote: Omit<Quote, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateQuote: (id: string, updates: Partial<Quote>) => void;
  deleteQuote: (id: string) => void;
  getQuote: (id: string) => Quote | undefined;
  convertQuoteToInvoice: (quoteId: string) => void;
  
  // Expense actions
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateExpense: (id: string, updates: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  getExpense: (id: string) => Expense | undefined;
  
  // Payment actions
  addPayment: (payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updatePayment: (id: string, updates: Partial<Payment>) => void;
  deletePayment: (id: string) => void;
  getPayment: (id: string) => Payment | undefined;
  
  // Dashboard data
  getDashboardStats: () => DashboardStats;
  getChartData: () => ChartData;
  
  // Utility actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

// Helper functions
const generateId = () => Math.random().toString(36).substr(2, 9);
const now = () => new Date();

const calculateInvoiceTotal = (lineItems: any[]) => {
  const subtotal = lineItems.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.1; // 10% tax - should be configurable
  return { subtotal, tax, total: subtotal + tax };
};

const calculateProjectProfit = (revenue: number, expenses: Expense[]) => {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return revenue - totalExpenses;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state with mock data for UI development
      customers: [
        {
          id: '1',
          name: 'John Smith',
          phone: '(555) 123-4567',
          email: 'john@example.com',
          address: '123 Main St, Anytown, USA',
          notes: 'Prefers morning appointments',
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-15'),
        },
        {
          id: '2',
          name: 'Sarah Johnson',
          phone: '(555) 987-6543',
          email: 'sarah@example.com',
          address: '456 Oak Ave, Somewhere, USA',
          notes: 'Repeat customer, very satisfied',
          createdAt: new Date('2024-01-20'),
          updatedAt: new Date('2024-01-20'),
        },
        {
          id: '3',
          name: 'Mike Wilson',
          phone: '(555) 456-7890',
          email: '',
          address: '789 Pine Rd, Elsewhere, USA',
          notes: 'Prefers weekend work',
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date('2024-02-01'),
        },
      ],
      projects: [
        {
          id: '1',
          title: 'Kitchen Renovation',
          type: ProjectType.CARPENTRY,
          customerId: '1',
          description: 'Complete kitchen cabinet installation and countertop replacement',
          status: ProjectStatus.IN_PROGRESS,
          revenue: 15000,
          expenses: 8500,
          profit: 6500,
          startDate: new Date('2024-01-20'),
          endDate: new Date('2024-02-15'),
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-20'),
        },
        {
          id: '2',
          title: 'Living Room Painting',
          type: ProjectType.PAINTING,
          customerId: '2',
          description: 'Interior painting of living room and hallway',
          status: ProjectStatus.COMPLETED,
          revenue: 2500,
          expenses: 800,
          profit: 1700,
          startDate: new Date('2024-01-10'),
          endDate: new Date('2024-01-18'),
          createdAt: new Date('2024-01-05'),
          updatedAt: new Date('2024-01-18'),
        },
        {
          id: '3',
          title: 'Electrical Panel Upgrade',
          type: ProjectType.ELECTRICAL,
          customerId: '3',
          description: 'Upgrade electrical panel to 200A service',
          status: ProjectStatus.QUOTE,
          revenue: 0,
          expenses: 0,
          profit: 0,
          startDate: undefined,
          endDate: undefined,
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date('2024-02-01'),
        },
      ],
      invoices: [
        {
          id: '1',
          projectId: '1',
          customerId: '1',
          invoiceNumber: 'INV-20240120-001',
          lineItems: [
            { id: '1', description: 'Kitchen cabinets', quantity: 1, unitPrice: 8000, total: 8000 },
            { id: '2', description: 'Countertop installation', quantity: 1, unitPrice: 3000, total: 3000 },
            { id: '3', description: 'Labor', quantity: 40, unitPrice: 100, total: 4000 },
          ],
          subtotal: 15000,
          tax: 1500,
          total: 16500,
          dueDate: new Date('2024-02-20'),
          status: InvoiceStatus.SENT,
          notes: 'Payment due within 30 days',
          createdAt: new Date('2024-01-20'),
          updatedAt: new Date('2024-01-20'),
        },
        {
          id: '2',
          projectId: '2',
          customerId: '2',
          invoiceNumber: 'INV-20240118-002',
          lineItems: [
            { id: '1', description: 'Paint materials', quantity: 1, unitPrice: 200, total: 200 },
            { id: '2', description: 'Labor', quantity: 16, unitPrice: 50, total: 800 },
          ],
          subtotal: 1000,
          tax: 100,
          total: 1100,
          dueDate: new Date('2024-01-28'),
          status: InvoiceStatus.PAID,
          notes: 'Payment received',
          createdAt: new Date('2024-01-18'),
          updatedAt: new Date('2024-01-25'),
        },
      ],
      quotes: [
        {
          id: '1',
          projectId: '3',
          customerId: '3',
          quoteNumber: 'QUO-20240201-001',
          lineItems: [
            { id: '1', description: '200A electrical panel', quantity: 1, unitPrice: 1200, total: 1200 },
            { id: '2', description: 'Installation labor', quantity: 8, unitPrice: 150, total: 1200 },
            { id: '3', description: 'Permits and inspection', quantity: 1, unitPrice: 300, total: 300 },
          ],
          subtotal: 2700,
          tax: 270,
          total: 2970,
          validUntil: new Date('2024-03-01'),
          status: QuoteStatus.SENT,
          notes: 'Quote valid for 30 days',
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date('2024-02-01'),
        },
      ],
      expenses: [
        {
          id: '1',
          projectId: '1',
          description: 'Cabinet materials',
          category: ExpenseCategory.MATERIALS,
          amount: 6000,
          date: new Date('2024-01-18'),
          createdAt: new Date('2024-01-18'),
          updatedAt: new Date('2024-01-18'),
        },
        {
          id: '2',
          projectId: '1',
          description: 'Countertop materials',
          category: ExpenseCategory.MATERIALS,
          amount: 2000,
          date: new Date('2024-01-19'),
          createdAt: new Date('2024-01-19'),
          updatedAt: new Date('2024-01-19'),
        },
        {
          id: '3',
          projectId: '1',
          description: 'Transportation',
          category: ExpenseCategory.TRANSPORT,
          amount: 500,
          date: new Date('2024-01-20'),
          createdAt: new Date('2024-01-20'),
          updatedAt: new Date('2024-01-20'),
        },
        {
          id: '4',
          projectId: '2',
          description: 'Paint supplies',
          category: ExpenseCategory.MATERIALS,
          amount: 200,
          date: new Date('2024-01-12'),
          createdAt: new Date('2024-01-12'),
          updatedAt: new Date('2024-01-12'),
        },
        {
          id: '5',
          projectId: '2',
          description: 'Gas for travel',
          category: ExpenseCategory.TRANSPORT,
          amount: 50,
          date: new Date('2024-01-15'),
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-15'),
        },
      ],
      payments: [
        {
          id: '1',
          invoiceId: '2',
          amount: 1100,
          method: PaymentMethod.BANK_TRANSFER,
          date: new Date('2024-01-25'),
          reference: 'TXN-123456',
          notes: 'Payment received via bank transfer',
          createdAt: new Date('2024-01-25'),
          updatedAt: new Date('2024-01-25'),
        },
      ],
      isLoading: false,
      error: null,
      
      // Customer actions
      addCustomer: (customerData) => {
        const customer: Customer = {
          ...customerData,
          id: generateId(),
          createdAt: now(),
          updatedAt: now(),
        };
        set((state) => ({
          customers: [...state.customers, customer],
        }));
      },
      
      updateCustomer: (id, updates) => {
        set((state) => ({
          customers: state.customers.map((customer) =>
            customer.id === id
              ? { ...customer, ...updates, updatedAt: now() }
              : customer
          ),
        }));
      },
      
      deleteCustomer: (id) => {
        set((state) => ({
          customers: state.customers.filter((customer) => customer.id !== id),
        }));
      },
      
      getCustomer: (id) => {
        return get().customers.find((customer) => customer.id === id);
      },
      
      // Project actions
      addProject: (projectData) => {
        const project: Project = {
          ...projectData,
          id: generateId(),
          createdAt: now(),
          updatedAt: now(),
        };
        set((state) => ({
          projects: [...state.projects, project],
        }));
      },
      
      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((project) =>
            project.id === id
              ? { ...project, ...updates, updatedAt: now() }
              : project
          ),
        }));
      },
      
      deleteProject: (id) => {
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
        }));
      },
      
      getProject: (id) => {
        return get().projects.find((project) => project.id === id);
      },
      
      // Invoice actions
      addInvoice: (invoiceData) => {
        const invoice: Invoice = {
          ...invoiceData,
          id: generateId(),
          createdAt: now(),
          updatedAt: now(),
        };
        set((state) => ({
          invoices: [...state.invoices, invoice],
        }));
      },
      
      updateInvoice: (id, updates) => {
        set((state) => ({
          invoices: state.invoices.map((invoice) =>
            invoice.id === id
              ? { ...invoice, ...updates, updatedAt: now() }
              : invoice
          ),
        }));
      },
      
      deleteInvoice: (id) => {
        set((state) => ({
          invoices: state.invoices.filter((invoice) => invoice.id !== id),
        }));
      },
      
      getInvoice: (id) => {
        return get().invoices.find((invoice) => invoice.id === id);
      },
      
      // Quote actions
      addQuote: (quoteData) => {
        const quote: Quote = {
          ...quoteData,
          id: generateId(),
          createdAt: now(),
          updatedAt: now(),
        };
        set((state) => ({
          quotes: [...state.quotes, quote],
        }));
      },
      
      updateQuote: (id, updates) => {
        set((state) => ({
          quotes: state.quotes.map((quote) =>
            quote.id === id
              ? { ...quote, ...updates, updatedAt: now() }
              : quote
          ),
        }));
      },
      
      deleteQuote: (id) => {
        set((state) => ({
          quotes: state.quotes.filter((quote) => quote.id !== id),
        }));
      },
      
      getQuote: (id) => {
        return get().quotes.find((quote) => quote.id === id);
      },
      
      convertQuoteToInvoice: (quoteId) => {
        const quote = get().getQuote(quoteId);
        if (!quote) return;
        
        const invoiceData = {
          projectId: quote.projectId,
          customerId: quote.customerId,
          invoiceNumber: `INV-${Date.now()}`,
          lineItems: quote.lineItems,
          subtotal: quote.subtotal,
          tax: quote.tax,
          total: quote.total,
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
          status: InvoiceStatus.DRAFT,
          notes: quote.notes,
        };
        
        get().addInvoice(invoiceData);
        get().updateQuote(quoteId, { status: QuoteStatus.ACCEPTED });
      },
      
      // Expense actions
      addExpense: (expenseData) => {
        const expense: Expense = {
          ...expenseData,
          id: generateId(),
          createdAt: now(),
          updatedAt: now(),
        };
        set((state) => ({
          expenses: [...state.expenses, expense],
        }));
      },
      
      updateExpense: (id, updates) => {
        set((state) => ({
          expenses: state.expenses.map((expense) =>
            expense.id === id
              ? { ...expense, ...updates, updatedAt: now() }
              : expense
          ),
        }));
      },
      
      deleteExpense: (id) => {
        set((state) => ({
          expenses: state.expenses.filter((expense) => expense.id !== id),
        }));
      },
      
      getExpense: (id) => {
        return get().expenses.find((expense) => expense.id === id);
      },
      
      // Payment actions
      addPayment: (paymentData) => {
        const payment: Payment = {
          ...paymentData,
          id: generateId(),
          createdAt: now(),
          updatedAt: now(),
        };
        set((state) => ({
          payments: [...state.payments, payment],
        }));
      },
      
      updatePayment: (id, updates) => {
        set((state) => ({
          payments: state.payments.map((payment) =>
            payment.id === id
              ? { ...payment, ...updates, updatedAt: now() }
              : payment
          ),
        }));
      },
      
      deletePayment: (id) => {
        set((state) => ({
          payments: state.payments.filter((payment) => payment.id !== id),
        }));
      },
      
      getPayment: (id) => {
        return get().payments.find((payment) => payment.id === id);
      },
      
      // Dashboard data
      getDashboardStats: () => {
        const state = get();
        const totalRevenue = state.invoices.reduce((sum, invoice) => sum + invoice.total, 0);
        const totalExpenses = state.expenses.reduce((sum, expense) => sum + expense.amount, 0);
        const netProfit = totalRevenue - totalExpenses;
        const activeProjects = state.projects.filter(p => p.status === ProjectStatus.IN_PROGRESS).length;
        const unpaidInvoices = state.invoices.filter(i => i.status === InvoiceStatus.SENT).length;
        const overdueInvoices = state.invoices.filter(i => 
          i.status === InvoiceStatus.SENT && new Date(i.dueDate) < new Date()
        ).length;
        const totalCustomers = state.customers.length;
        
        return {
          totalRevenue,
          totalExpenses,
          netProfit,
          activeProjects,
          unpaidInvoices,
          overdueInvoices,
          totalCustomers,
        };
      },
      
      getChartData: () => {
        const state = get();
        
        // Revenue by project type
        const revenueByType = Object.values(ProjectType).map(type => {
          const projects = state.projects.filter(p => p.type === type);
          const amount = projects.reduce((sum, project) => {
            const projectInvoices = state.invoices.filter(i => i.projectId === project.id);
            return sum + projectInvoices.reduce((invoiceSum, invoice) => invoiceSum + invoice.total, 0);
          }, 0);
          return { type, amount };
        });
        
        // Top customers
        const topCustomers = state.customers.map(customer => {
          const customerInvoices = state.invoices.filter(i => i.customerId === customer.id);
          const revenue = customerInvoices.reduce((sum, invoice) => sum + invoice.total, 0);
          return { customer, revenue };
        }).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
        
        // Profit trend (last 6 months)
        const profitTrend = [];
        for (let i = 5; i >= 0; i--) {
          const date = new Date();
          date.setMonth(date.getMonth() - i);
          const month = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
          
          const monthInvoices = state.invoices.filter(invoice => {
            const invoiceDate = new Date(invoice.createdAt);
            return invoiceDate.getMonth() === date.getMonth() && 
                   invoiceDate.getFullYear() === date.getFullYear();
          });
          
          const monthExpenses = state.expenses.filter(expense => {
            const expenseDate = new Date(expense.date);
            return expenseDate.getMonth() === date.getMonth() && 
                   expenseDate.getFullYear() === date.getFullYear();
          });
          
          const revenue = monthInvoices.reduce((sum, invoice) => sum + invoice.total, 0);
          const expenses = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
          const profit = revenue - expenses;
          
          profitTrend.push({ month, profit });
        }
        
        return {
          revenueByType,
          topCustomers,
          profitTrend,
        };
      },
      
      // Utility actions
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'handy-pro-storage',
      partialize: (state) => ({
        customers: state.customers,
        projects: state.projects,
        invoices: state.invoices,
        quotes: state.quotes,
        expenses: state.expenses,
        payments: state.payments,
      }),
    }
  )
);
