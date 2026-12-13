import { Shield } from 'lucide-react';

export default function AdminModerationPage() {
  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-black font-heading text-gray-900">Moderation Queue</h1>
        <p className="text-gray-400 text-sm mt-1">Review flagged updates, comments, and reports.</p>
      </header>

      <div className="bg-white rounded-2xl border shadow-sm p-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6">
          <Shield className="w-8 h-8 text-indigo-500" />
        </div>
        <h2 className="text-2xl font-black font-heading text-gray-900 mb-2">Coming Soon</h2>
        <p className="text-gray-500 max-w-md">
          The moderation suite is currently under development. You will be able to review flagged content and update logs here in a future release.
        </p>
      </div>
    </>
  );
}
