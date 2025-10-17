// components/InvoiceForm.js
import React from 'react';

const InvoiceForm = ({ 
  invoiceData, 
  updateInvoiceData, 
  updateItem, 
  addItem, 
  removeItem 
}) => {
  return (
    <div className="invoice-form">
      <div className="form-section">
        <h3>Company Information</h3>
        <div className="form-group">
          <label>Company Name</label>
          <input
            type="text"
            value={invoiceData.companyName}
            onChange={(e) => updateInvoiceData('companyName', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea
            value={invoiceData.companyAddress}
            onChange={(e) => updateInvoiceData('companyAddress', e.target.value)}
            rows="3"
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={invoiceData.companyEmail}
            onChange={(e) => updateInvoiceData('companyEmail', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            value={invoiceData.companyPhone}
            onChange={(e) => updateInvoiceData('companyPhone', e.target.value)}
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Client Information</h3>
        <div className="form-group">
          <label>Client Name</label>
          <input
            type="text"
            value={invoiceData.clientName}
            onChange={(e) => updateInvoiceData('clientName', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Client Address</label>
          <textarea
            value={invoiceData.clientAddress}
            onChange={(e) => updateInvoiceData('clientAddress', e.target.value)}
            rows="3"
          />
        </div>
        <div className="form-group">
          <label>Client Email</label>
          <input
            type="email"
            value={invoiceData.clientEmail}
            onChange={(e) => updateInvoiceData('clientEmail', e.target.value)}
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Invoice Details</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Invoice Number</label>
            <input
              type="text"
              value={invoiceData.invoiceNumber}
              onChange={(e) => updateInvoiceData('invoiceNumber', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Invoice Date</label>
            <input
              type="date"
              value={invoiceData.invoiceDate}
              onChange={(e) => updateInvoiceData('invoiceDate', e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              value={invoiceData.dueDate}
              onChange={(e) => updateInvoiceData('dueDate', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Currency</label>
            <select
              value={invoiceData.currency}
              onChange={(e) => updateInvoiceData('currency', e.target.value)}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Items & Services</h3>
        {invoiceData.items.map((item, index) => (
          <div key={item.id} className="item-row">
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                value={item.description}
                onChange={(e) => updateItem(index, 'description', e.target.value)}
                placeholder="Item description"
              />
            </div>
            <div className="item-details">
              <div className="form-group">
                <label>Qty</label>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value))}
                  min="1"
                />
              </div>
              <div className="form-group">
                <label>Rate</label>
                <input
                  type="number"
                  value={item.rate}
                  onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value))}
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="form-group">
                <label>Amount</label>
                <input
                  type="text"
                  value={`${invoiceData.currency} ${item.amount.toFixed(2)}`}
                  disabled
                  className="amount-display"
                />
              </div>
              <button 
                type="button" 
                className="btn-remove"
                onClick={() => removeItem(index)}
              >
                ×
              </button>
            </div>
          </div>
        ))}
        <button type="button" className="btn-add-item" onClick={addItem}>
          + Add Item
        </button>
      </div>

      <div className="form-section">
        <h3>Totals & Notes</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Tax Rate (%)</label>
            <input
              type="number"
              value={invoiceData.taxRate}
              onChange={(e) => updateInvoiceData('taxRate', parseFloat(e.target.value))}
              min="0"
              step="0.1"
            />
          </div>
          <div className="form-group">
            <label>Discount</label>
            <input
              type="number"
              value={invoiceData.discount}
              onChange={(e) => updateInvoiceData('discount', parseFloat(e.target.value))}
              min="0"
              step="0.01"
            />
          </div>
        </div>
        <div className="form-group">
          <label>Notes</label>
          <textarea
            value={invoiceData.notes}
            onChange={(e) => updateInvoiceData('notes', e.target.value)}
            rows="3"
          />
        </div>
        <div className="form-group">
          <label>Terms & Conditions</label>
          <textarea
            value={invoiceData.terms}
            onChange={(e) => updateInvoiceData('terms', e.target.value)}
            rows="3"
          />
        </div>
      </div>
    </div>
  );
};

export default InvoiceForm;