import { Receipt } from 'lucide-react';

export default function AdminReceiptsPage() {
  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-black font-heading text-gray-900">Receipt Queue</h1>
        <p className="text-gray-400 text-sm mt-1">Review and verify donation receipts.</p>
      </header>

      <div className="bg-white rounded-2xl border shadow-sm p-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-6">
          <Receipt className="w-8 h-8 text-emerald-500" />
        </div>
        <h2 className="text-2xl font-black font-heading text-gray-900 mb-2">Coming Soon</h2>
        <p className="text-gray-500 max-w-md">
          The receipt processing and validation system is currently under development. This queue will be active once the payment module is finalized.
        </p>
      </div>
    </>
  );
}
