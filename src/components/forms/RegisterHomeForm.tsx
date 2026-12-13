'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SRI_LANKA_DISTRICTS } from '@/lib/data';

export default function RegisterHomeForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-surface-container-low rounded-3xl p-10 max-w-md w-full text-center hand-drawn-border shadow-[0_0_30px_rgba(57,255,186,0.2)]">
          <div className="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-6 hand-drawn-border">
            <span className="material-symbols-outlined text-primary neon-glow-text" style={{ fontSize: '40px' }}>check_circle</span>
          </div>
          <h2 className="font-headline-lg text-primary mb-4 neon-glow-text">Application Received</h2>
          <p className="font-body-md text-on-surface-variant mb-6">
            Thank you for registering your home with BeyondCare. Our team will review your details and contact you at the provided phone number within 3-5 business days to verify your DPCCS registration.
          </p>
          <div className="bg-surface p-4 hand-drawn-border mb-8 text-left">
            <p className="font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Reference Number</p>
            <p className="font-headline-sm text-on-surface">APP-2026-8942</p>
          </div>
          <Link href="/" className="bg-primary text-on-primary px-6 py-3 hand-drawn-border font-label-md neon-glow-btn w-full block">Return Home</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-surface-container-low p-8 sm:p-12 hand-drawn-border shadow-lg">
      
      {/* Section 1 */}
      <div className="space-y-4">
        <h3 className="font-headline-md text-primary border-b border-dashed border-outline-variant pb-2 mb-4">1. Contact Person Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Full Name</label>
            <input type="text" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Role/Position</label>
            <input type="text" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Email Address</label>
            <input type="email" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Phone Number</label>
            <input type="tel" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="space-y-4 pt-6">
        <h3 className="font-headline-md text-primary border-b border-dashed border-outline-variant pb-2 mb-4">2. Home Details</h3>
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Official Name of Home</label>
          <input type="text" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">District</label>
            <select required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors">
              <option value="">Select District</option>
              {SRI_LANKA_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Year Established</label>
            <input type="number" min="1900" max="2026" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
        </div>
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Current Number of Children</label>
          <input type="number" min="1" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
        </div>
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Brief Story / Description</label>
          <textarea required rows={4} className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors resize-none" placeholder="Tell us about the history and mission of your home..."></textarea>
        </div>
      </div>

      {/* Section 3 */}
      <div className="space-y-4 pt-6">
        <h3 className="font-headline-md text-primary border-b border-dashed border-outline-variant pb-2 mb-4">3. Bank Details</h3>
        <div className="bg-error-container/20 text-error p-4 hand-drawn-border text-sm mb-4">
          Must be the official institutional bank account. Personal accounts will be rejected.
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Bank Name</label>
            <input type="text" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Branch</label>
            <input type="text" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Account Name</label>
            <input type="text" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Account Number</label>
            <input type="text" required className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors" />
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="space-y-4 pt-6">
        <h3 className="font-headline-md text-primary border-b border-dashed border-outline-variant pb-2 mb-4">4. Documentation</h3>
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">DPCCS Registration Certificate (Required)</label>
          <input type="file" required accept="image/*,application/pdf" className="w-full p-3 bg-surface border-2 border-outline-variant outline-none focus:border-primary text-on-surface hand-drawn-border transition-colors cursor-pointer" />
          <p className="text-xs text-on-surface-variant mt-1">Department of Probation and Child Care Services valid certificate.</p>
        </div>
      </div>

      {/* Agreements */}
      <div className="space-y-3 pt-6 border-t border-dashed border-outline-variant">
        <label className="flex items-start gap-3 cursor-pointer group">
          <input type="checkbox" required className="mt-1 w-4 h-4 bg-surface-container-high border-outline-variant text-primary focus:ring-primary rounded" />
          <span className="font-body-md text-on-surface-variant text-sm group-hover:text-on-surface transition-colors">I confirm that all information provided is accurate and belongs to the official institution.</span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer group">
          <input type="checkbox" required className="mt-1 w-4 h-4 bg-surface-container-high border-outline-variant text-primary focus:ring-primary rounded" />
          <span className="font-body-md text-on-surface-variant text-sm group-hover:text-on-surface transition-colors">I agree to the BeyondCare <Link href="/terms" className="text-primary hover:neon-glow-text transition-all">Terms of Service</Link> and <Link href="/safeguarding" className="text-primary hover:neon-glow-text transition-all">Child Safeguarding Policy</Link>.</span>
        </label>
      </div>

      <div className="pt-4">
        <button type="submit" className="bg-primary text-on-primary w-full py-4 font-label-md text-lg hand-drawn-border neon-glow-btn hover:bg-surface-tint transition-all">
          Submit Application
        </button>
      </div>
    </form>
  );
}
