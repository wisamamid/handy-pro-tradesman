import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Customers } from './pages/Customers';
import { Projects } from './pages/Projects';
import { Invoices } from './pages/Invoices';
import { Expenses } from './pages/Expenses';
import { CustomerDetail } from './pages/CustomerDetail';
import { ProjectDetail } from './pages/ProjectDetail';
import { InvoiceDetail } from './pages/InvoiceDetail';
import './index.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/new" element={<CustomerDetail />} />
          <Route path="/customers/:id" element={<CustomerDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/new" element={<ProjectDetail />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/invoices/new" element={<InvoiceDetail />} />
          <Route path="/invoices/:id" element={<InvoiceDetail />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/expenses/new" element={<InvoiceDetail />} />
          <Route path="/expenses/:id" element={<InvoiceDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
