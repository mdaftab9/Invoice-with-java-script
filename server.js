// models/Invoice.js
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  description: String,
  quantity: Number,
  rate: Number,
  amount: Number
});

const invoiceSchema = new mongoose.Schema({
  companyName: String,
  companyAddress: String,
  companyEmail: String,
  companyPhone: String,
  clientName: String,
  clientAddress: String,
  clientEmail: String,
  clientPhone: String,
  invoiceNumber: String,
  invoiceDate: Date,
  dueDate: Date,
  currency: String,
  items: [itemSchema],
  subtotal: Number,
  taxRate: Number,
  taxAmount: Number,
  discount: Number,
  total: Number,
  notes: String,
  terms: String,
  template: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Invoice', invoiceSchema);