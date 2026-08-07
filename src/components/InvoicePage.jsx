import React from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Printer, Store } from 'lucide-react';

export const InvoicePage = () => {
  const { id } = useParams();
  const { orders } = useApp();

  const order = orders.find(o => o.id === id);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Invoice Not Found</h2>
        </div>
      </div>
    );
  }

  const subtotal = order.totalAmount || 0;
  const grandTotal = subtotal;

  const invoiceDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 print:bg-white print:py-0 print:px-0">
      <style>
        {`
          @media print {
            body { background: white !important; }
            .no-print { display: none !important; }
            .print-only { display: block !important; }
            * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            @page { margin: 15mm; }
          }
        `}
      </style>

      {/* Header Actions (No Print) */}
      <div className="max-w-4xl mx-auto mb-8 flex items-center justify-end no-print">
        <button onClick={() => window.print()} className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-md">
          <Printer size={18} /> Print Invoice
        </button>
      </div>

      {/* Invoice Document */}
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden print:border-none print:shadow-none print:rounded-none">
        
        {/* Top Banner */}
        <div className="h-4 bg-emerald-600 w-full"></div>

        <div className="p-10 md:p-14">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 border border-emerald-100 print:bg-emerald-50 print:text-emerald-600">
                  <Store size={26} />
                </div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight print:text-slate-900 uppercase">
                  {order.supplierName || 'Global Textiles Ltd'}
                </h1>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed print:text-slate-600 max-w-[250px]">
                Global Textiles & Apparel Network<br />
                Business Park, Sector 4<br />
                hello@globaltextiles.com
              </p>
            </div>
            
            <div className="text-left md:text-right">
              <h2 className="text-4xl font-black text-slate-200 tracking-wider mb-4 print:text-slate-200">INVOICE</h2>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-right">
                <span className="font-semibold text-slate-500 print:text-slate-500">Invoice Ref:</span>
                <span className="font-bold text-slate-900 print:text-slate-900">
                  {order.id.startsWith('PO-') ? order.id.replace('PO-', 'INV-') : 'INV-' + order.id.slice(-8).toUpperCase()}
                </span>
                
                <span className="font-semibold text-slate-500 print:text-slate-500">Date Issued:</span>
                <span className="font-bold text-slate-900 print:text-slate-900">{invoiceDate}</span>
                
                <span className="font-semibold text-slate-500 print:text-slate-500">Due Date:</span>
                <span className="font-bold text-slate-900 print:text-slate-900">{dueDate}</span>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-200 w-full mb-10 print:bg-slate-200"></div>

          {/* Billing Info */}
          <div className="flex flex-col md:flex-row justify-between mb-12 gap-8">
            <div className="flex-1">
              <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3 print:text-emerald-600">Billed To</h3>
              <p className="font-bold text-lg text-slate-900 mb-1 print:text-slate-900">{order.buyerName}</p>
              <p className="text-slate-500 text-sm print:text-slate-600">{order.buyerEmail}</p>
            </div>
            <div className="flex-1">
              <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3 print:text-emerald-600">Shipped To</h3>
              <p className="text-slate-700 text-sm leading-relaxed font-medium print:text-slate-700 max-w-[300px]">
                {order.shippingAddress || '100 Garment District, Suite 500, New York, NY 10018'}
              </p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="mb-10 overflow-x-auto rounded-xl border border-slate-200 print:border-none print:rounded-none">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 print:bg-slate-50">
                <tr>
                  <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 print:text-slate-500">Description</th>
                  <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 print:text-slate-500 text-right">Qty</th>
                  <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 print:text-slate-500 text-right">Unit Price</th>
                  <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 print:text-slate-500 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 print:divide-slate-200">
                {order.items?.map((item, idx) => (
                  <tr key={idx} className="print:break-inside-avoid">
                    <td className="px-5 py-4">
                      <p className="font-bold text-sm text-slate-900 print:text-slate-900 mb-0.5">{item.title}</p>
                      <p className="text-xs text-slate-500 print:text-slate-500">Color: {item.color || 'Default'}</p>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-700 print:text-slate-700 text-right">
                      {item.quantity} {item.unit || 'units'}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-700 print:text-slate-700 text-right">
                      ₹{item.unitPrice?.toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-slate-900 print:text-slate-900 text-right">
                      ₹{item.totalPrice?.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Section */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 print:break-inside-avoid">
            <div className="flex-1">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 print:text-slate-500">Payment Instructions</h3>
              <p className="text-sm text-slate-700 print:text-slate-700 mb-1">
                <span className="font-semibold">Bank:</span> Global Merchants Bank<br />
                <span className="font-semibold">Account:</span> 0000-1234-5678-9012<br />
                <span className="font-semibold">IFSC / SWIFT:</span> GLOBMERCHXX
              </p>
              <p className="text-xs text-slate-400 mt-4 print:text-slate-400 max-w-[250px]">
                Payment due within 30 days of invoice issuance. Late payments may be subject to a 1.5% monthly fee.
              </p>
            </div>

            <div className="w-full md:w-80 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="font-semibold text-slate-600 print:text-slate-600">Subtotal</span>
                <span className="font-bold text-slate-900 print:text-slate-900">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="h-px bg-slate-200 w-full print:bg-slate-200"></div>
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 print:bg-slate-50 print:p-0 print:border-none">
                <span className="font-bold text-slate-800 print:text-slate-800">Grand Total</span>
                <span className="text-2xl font-black text-emerald-600 print:text-emerald-600">₹{grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

        </div>
        
        {/* Footer Banner */}
        <div className="bg-slate-50 px-10 py-6 border-t border-slate-200 text-center text-xs text-slate-500 print:bg-white print:border-none print:text-slate-500">
          Thank you for your business. For any inquiries regarding this invoice, please contact accounting@globaltextiles.com.
        </div>
      </div>
    </div>
  );
};
