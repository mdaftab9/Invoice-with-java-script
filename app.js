// App.js
import React, { useState, useRef } from 'react';
import './App.css';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import TemplateSelector from './components/TemplateSelector';
import { generatePDF } from './utils/pdfGenerator';

function App() {
  const [invoiceData, setInvoiceData] = useState({
    // Company Information
    companyName: 'Your Company Name',
    companyAddress: '123 Business St, City, State 12345',
    companyEmail: 'hello@company.com',
    companyPhone: '+1 (555) 123-4567',
    companyLogo: '',
    
    // Client Information
    clientName: '',
    clientAddress: '',
    clientEmail: '',
    clientPhone: '',
    
    // Invoice Details
    invoiceNumber: `INV-${Date.now()}`,
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    currency: 'USD',
    
    // Items
    items: [
      {
        id: 1,
        description: '',
        quantity: 1,
        rate: 0,
        amount: 0
      }
    ],
    
    // Totals
    subtotal: 0,
    taxRate: 0,
    taxAmount: 0,
    discount: 0,
    total: 0,
    
    // Additional Fields
    notes: 'Thank you for your business!',
    terms: 'Payment due within 15 days'
  });

  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const invoiceRef = useRef();

  const updateInvoiceData = (field, value) => {
    setInvoiceData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateItem = (index, field, value) => {
    const updatedItems = [...invoiceData.items];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    };

    // Calculate amount
    if (field === 'quantity' || field === 'rate') {
      const quantity = field === 'quantity' ? value : updatedItems[index].quantity;
      const rate = field === 'rate' ? value : updatedItems[index].rate;
      updatedItems[index].amount = quantity * rate;
    }

    // Calculate totals
    const subtotal = updatedItems.reduce((sum, item) => sum + item.amount, 0);
    const taxAmount = subtotal * (invoiceData.taxRate / 100);
    const total = subtotal + taxAmount - invoiceData.discount;

    setInvoiceData(prev => ({
      ...prev,
      items: updatedItems,
      subtotal,
      taxAmount,
      total
    }));
  };

  const addItem = () => {
    setInvoiceData(prev => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: prev.items.length + 1,
          description: '',
          quantity: 1,
          rate: 0,
          amount: 0
        }
      ]
    }));
  };

  const removeItem = (index) => {
    if (invoiceData.items.length > 1) {
      const updatedItems = invoiceData.items.filter((_, i) => i !== index);
      setInvoiceData(prev => ({
        ...prev,
        items: updatedItems
      }));
    }
  };

  const handleDownloadPDF = async () => {
    await generatePDF(invoiceRef.current, `invoice-${invoiceData.invoiceNumber}.pdf`);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Invoice Generator</h1>
        <p>Create professional invoices in minutes</p>
      </header>

      <div className="app-container">
        <div className="sidebar">
          <TemplateSelector 
            selectedTemplate={selectedTemplate}
            onTemplateChange={setSelectedTemplate}
          />
          
          <InvoiceForm
            invoiceData={invoiceData}
            updateInvoiceData={updateInvoiceData}
            updateItem={updateItem}
            addItem={addItem}
            removeItem={removeItem}
          />
        </div>

        <div className="preview-section">
          <div className="preview-actions">
            <button onClick={handleDownloadPDF} className="btn-primary">
              Download PDF
            </button>
            <button onClick={() => window.print()} className="btn-secondary">
              Print
            </button>
          </div>

          <div ref={invoiceRef}>
            <InvoicePreview 
              invoiceData={invoiceData}
              template={selectedTemplate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;