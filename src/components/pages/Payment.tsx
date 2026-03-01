import React from "react";
import { Download, CheckCircle, Clock, CreditCard } from "lucide-react";

/* ============================
   Types
============================ */

type Status = "Paid" | "Pending";

interface Invoice {
  id: string;
  description: string;
  amount: number;
  date: string;
  status: Status;
}

/* ============================
   Reusable Components
============================ */

const SummaryCard = ({ title, value }: { title: string; value: string }) => (
  <div className="bg-white rounded-xl shadow-sm border p-5 w-full">
    <p className="text-sm text-gray-500">{title}</p>
    <h3 className="text-2xl font-semibold mt-1">{value}</h3>
  </div>
);

const StatusBadge = ({ status }: { status: Status }) => {
  const isPaid = status === "Paid";

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium
      ${
        isPaid ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-600"
      }`}
    >
      {isPaid ? <CheckCircle size={14} /> : <Clock size={14} />}
      {status}
    </span>
  );
};

const InvoiceRow = ({ invoice }: { invoice: Invoice }) => (
  <tr className="border-t">
    <td className="py-4 font-medium text-blue-600">{invoice.id}</td>
    <td className="py-4">{invoice.description}</td>
    <td className="py-4">${invoice.amount.toFixed(2)}</td>
    <td className="py-4 text-gray-500">{invoice.date}</td>
    <td className="py-4">
      <StatusBadge status={invoice.status} />
    </td>
    <td className="py-4">
      <button className="flex items-center gap-1 text-gray-600 hover:text-black">
        <Download size={16} />
        Download
      </button>
    </td>
  </tr>
);

const InvoiceCard = ({ invoice }: { invoice: Invoice }) => (
  <div className="bg-white rounded-xl border shadow-sm p-4 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="bg-gray-100 p-3 rounded-lg">
        <CreditCard size={20} className="text-blue-600" />
      </div>

      <div>
        <h4 className="font-medium">{invoice.description}</h4>
        <p className="text-sm text-gray-500">
          {invoice.id} • {invoice.date}
        </p>
      </div>
    </div>

    <div className="text-right">
      <p className="font-semibold">${invoice.amount.toFixed(2)}</p>
      <StatusBadge status={invoice.status} />
    </div>
  </div>
);

/* ============================
   Main Component
============================ */

const Payment: React.FC = () => {
  const invoices: Invoice[] = [
    {
      id: "INV-001",
      description: "Consultation Fee",
      amount: 250,
      date: "Jan 15, 2025",
      status: "Paid",
    },
    {
      id: "INV-002",
      description: "Application Processing",
      amount: 150,
      date: "Jan 28, 2025",
      status: "Paid",
    },
    {
      id: "INV-003",
      description: "Visa Assistance",
      amount: 500,
      date: "Feb 10, 2025",
      status: "Pending",
    },
    {
      id: "INV-004",
      description: "Document Verification",
      amount: 75,
      date: "Feb 12, 2025",
      status: "Pending",
    },
  ];

  const totalPaid = invoices
    .filter((i) => i.status === "Paid")
    .reduce((sum, i) => sum + i.amount, 0);

  const totalPending = invoices
    .filter((i) => i.status === "Pending")
    .reduce((sum, i) => sum + i.amount, 0);

  const totalServices = totalPaid + totalPending;

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Payments & Services</h1>
          <p className="text-gray-500 text-sm">
            View invoices and payment history
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <SummaryCard title="Total Paid" value={`$${totalPaid.toFixed(2)}`} />
          <SummaryCard title="Pending" value={`$${totalPending.toFixed(2)}`} />
          <SummaryCard
            title="Total Services"
            value={`$${totalServices.toFixed(2)}`}
          />
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
              <tr>
                <th className="px-6 py-4">Invoice</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="px-6">
              {invoices.map((invoice) => (
                <InvoiceRow key={invoice.id} invoice={invoice} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="flex flex-col gap-4 md:hidden">
          {invoices.map((invoice) => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Payment;
