// components/InvoicePreview.js
import React from 'react';

const InvoicePreview = ({ invoiceData, template }) => {
  const formatCurrency = (amount) => {
    const symbols = {
      USD: '$',
      EUR: '€',
      GBP: '£',
      INR: '₹'
    };
    return `${symbols[invoiceData.currency]}${amount.toFixed(2)}`;
  };

  const getTemplateClass = () => {
    return `invoice-template ${template}`;
  };

  return (
    <div className={getTemplateClass()}>
      <div className="invoice-header">
        <div className="company-info">
          <h2>{invoiceData.companyName}</h2>
          <p>{invoiceData.companyAddress}</p>
          <p>Email: {invoiceData.companyEmail}</p>
          <p>Phone: {invoiceData.companyPhone}</p>
        </div>
        <div className="invoice-title">
          <h1>INVOICE</h1>
          <div className="invoice-meta">
            <p><strong>Invoice #:</strong> {invoiceData.invoiceNumber}</p>
            <p><strong>Date:</strong> {new Date(invoiceData.invoiceDate).toLocaleDateString()}</p>
            <p><strong>Due Date:</strong> {new Date(invoiceData.dueDate).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <div className="client-section">
        <div className="bill-to">
          <h3>Bill To:</h3>
          <p><strong>{invoiceData.clientName}</strong></p>
          <p>{invoiceData.clientAddress}</p>
          <p>Email: {invoiceData.clientEmail}</p>
          {invoiceData.clientPhone && <p>Phone: {invoiceData.clientPhone}</p>}
        </div>
      </div>

      <div className="items-section">
        <table className="items-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Quantity</th>
              <th>Rate</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index}>
                <td>{item.description || "Item description"}</td>
                <td>{item.quantity}</td>
                <td>{formatCurrency(item.rate)}</td>
                <td>{formatCurrency(item.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="totals-section">
        <div className="totals-table">
          <div className="total-row">
            <span>Subtotal:</span>
            <span>{formatCurrency(invoiceData.subtotal)}</span>
          </div>
          {invoiceData.taxRate > 0 && (
            <div className="total-row">
              <span>Tax ({invoiceData.taxRate}%):</span>
              <span>{formatCurrency(invoiceData.taxAmount)}</span>
            </div>
          )}
          {invoiceData.discount > 0 && (
            <div className="total-row">
              <span>Discount:</span>
              <span>-{formatCurrency(invoiceData.discount)}</span>
            </div>
          )}
          <div className="total-row grand-total">
            <span><strong>Total:</strong></span>
            <span><strong>{formatCurrency(invoiceData.total)}</strong></span>
          </div>
        </div>
      </div>

      <div className="notes-section">
        <div className="notes">
          <h4>Notes</h4>
          <p>{invoiceData.notes}</p>
        </div>
        <div className="terms">
          <h4>Terms & Conditions</h4>
          <p>{invoiceData.terms}</p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;