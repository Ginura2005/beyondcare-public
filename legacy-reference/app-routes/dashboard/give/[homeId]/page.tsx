'use client';
import { useState, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { HOMES } from '@/lib/data';

export default function GiveFlowPage({ params }: { params: Promise<{ homeId: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const home = HOMES.find(h => h.id === resolvedParams.homeId);

  const [step, setStep] = useState(1);
  const [supportType, setSupportType] = useState<'general' | 'child' | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [amount, setAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState<'once' | 'monthly' | 'quarterly'>('monthly');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  if (!home) return <div>Home not found</div>;

  const nextStep = () => setStep(s => Math.min(5, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));
  const handleCopy = () => navigator.clipboard.writeText(`BC-${home.id.toUpperCase().split('-')[1]}-DEMO`);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setReceiptFile(e.target.files[0]);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files?.[0]) setReceiptFile(e.dataTransfer.files[0]);
  };

  const STEP_LABELS = ['Choose', 'Amount', 'Transfer', 'Receipt', 'Done'];

  return (
    <div className="text-on-surface min-h-screen flex flex-col font-body-md bg-background paper-grain">

      {/* Minimal header — logo only */}
      <header className="w-full max-w-[1200px] mx-auto px-4 md:px-[48px] py-6 flex justify-center border-b border-dashed border-outline-variant/30">
        <Link href="/" className="font-headline-lg text-primary tracking-tight" style={{ fontSize: '24px', fontWeight: 600 }}>
          BeyondCare
        </Link>
      </header>

      <main className="flex-grow w-full max-w-3xl mx-auto px-4 md:px-[48px] py-8 md:py-12">

        {/* Page heading */}
        <div className="text-center mb-10 md:mb-16">
          <h1
            className="font-headline-lg text-on-surface mb-2 tracking-tight"
            style={{ fontSize: '32px', lineHeight: '1.2', fontWeight: 600 }}
          >
            Make an Impact
          </h1>
          <p className="font-body-md text-on-surface-variant" style={{ fontSize: '16px' }}>
            Your contribution helps us provide warmth and care to <strong>{home.name}</strong>.
          </p>
        </div>

        {/* Progress indicator */}
        <div className="relative flex justify-between items-center mb-12 md:mb-16 max-w-lg mx-auto">
          {/* Dashed progress line */}
          <div className="absolute inset-0 flex items-center z-0 px-6">
            <div className="w-full h-[2px] progress-line" />
          </div>

          {STEP_LABELS.map((label, i) => {
            const stepNum = i + 1;
            const isActive = step === stepNum;
            const isDone = step > stepNum;
            return (
              <div key={label} className="relative z-10 flex flex-col items-center gap-2 bg-background px-2">
                <div
                  className={`w-8 h-8 flex items-center justify-center font-label-sm ${isActive ? 'hand-drawn-circle bg-primary-container text-on-primary-container' : isDone ? 'hand-drawn-circle bg-primary text-on-primary' : 'hand-drawn-circle-inactive bg-surface text-on-surface-variant'}`}
                  style={{ fontSize: '12px', fontWeight: 700 }}
                >
                  {isDone
                    ? <span className="material-symbols-outlined" style={{ fontSize: '16px', fontVariationSettings: "'FILL' 1" }}>check</span>
                    : stepNum
                  }
                </div>
                <span
                  className="font-label-sm hidden sm:block"
                  style={{ fontSize: '12px', fontWeight: 700, color: step >= stepNum ? 'var(--color-primary)' : 'var(--color-on-surface-variant)' }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Step content card */}
        <div
          className="bg-surface-container-lowest paper-shadow p-6 md:p-10 mb-8"
          style={{ transform: 'rotate(-0.5deg)' }}
        >
          <div style={{ transform: 'rotate(0.5deg)' }}>
            <AnimatePresence mode="wait">

              {/* ─── STEP 1: CHOOSE ─────────────────────────────── */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="font-headline-md text-on-surface mb-6" style={{ fontSize: '24px', fontWeight: 600 }}>How would you like to help?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
                    {/* General */}
                    <div
                      className={`p-5 cursor-pointer transition-all border-2 ${supportType === 'general' ? 'border-primary bg-primary-fixed/20' : 'border-outline-variant hover:border-outline'}`}
                      style={{ borderRadius: '2px' }}
                      onClick={() => { setSupportType('general'); setSelectedChildId(null); }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="material-symbols-outlined text-primary" style={{ fontSize: '30px' }}>family_home</span>
                        <div
                          className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                          style={{ borderColor: supportType === 'general' ? 'var(--color-primary)' : 'var(--color-outline-variant)' }}
                        >
                          {supportType === 'general' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                        </div>
                      </div>
                      <h3 className="font-label-md text-on-surface mb-1" style={{ fontWeight: 600, fontSize: '14px' }}>Support {home.name} Generally</h3>
                      <p className="font-body-md text-on-surface-variant text-sm leading-snug" style={{ fontSize: '14px' }}>
                        Funds go toward food, utilities, and urgent needs for all children.
                      </p>
                    </div>

                    {/* Specific child */}
                    <div
                      className={`p-5 transition-all border-2 ${supportType === 'child' ? 'border-primary bg-primary-fixed/20' : 'border-outline-variant hover:border-outline cursor-pointer'}`}
                      style={{ borderRadius: '2px' }}
                      onClick={() => setSupportType('child')}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="material-symbols-outlined text-secondary" style={{ fontSize: '30px' }}>face</span>
                        <div
                          className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                          style={{ borderColor: supportType === 'child' ? 'var(--color-primary)' : 'var(--color-outline-variant)' }}
                        >
                          {supportType === 'child' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                        </div>
                      </div>
                      <h3 className="font-label-md text-on-surface mb-1" style={{ fontWeight: 600, fontSize: '14px' }}>Support a Specific Child</h3>
                      <p className="font-body-md text-on-surface-variant text-sm leading-snug" style={{ fontSize: '14px' }}>
                        Choose a child whose journey you want to support directly.
                      </p>

                      {supportType === 'child' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-dashed border-outline-variant">
                          {home.children.map(child => (
                            <div
                              key={child.id}
                              className={`p-2 text-center cursor-pointer border-2 transition-all ${selectedChildId === child.id ? 'border-primary bg-primary-fixed/30' : 'border-outline-variant hover:border-outline'}`}
                              style={{ borderRadius: '2px' }}
                              onClick={(e) => { e.stopPropagation(); setSelectedChildId(child.id); }}
                            >
                              <div className="font-hand text-on-surface" style={{ fontSize: '20px', fontFamily: "'Caveat', cursive" }}>{child.codeName}</div>
                              <div className="font-label-sm text-on-surface-variant" style={{ fontSize: '11px', fontWeight: 700 }}>{child.ageRange} yrs</div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Sticky note tip */}
                  <div
                    className="relative bg-secondary-fixed-dim/30 p-4 pt-6 ml-auto w-full max-w-sm paper-shadow border border-secondary-container"
                    style={{ transform: 'rotate(1deg)', borderRadius: '2px' }}
                  >
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-sm" style={{ transform: 'rotate(-2deg)' }} />
                    <p className="font-body-md text-on-secondary-fixed-variant italic text-sm">
                      "Even a small monthly contribution helps us plan ahead and provide consistent support to those in need."
                    </p>
                  </div>

                  <div className="flex justify-end mt-8">
                    <button
                      disabled={!supportType || (supportType === 'child' && !selectedChildId)}
                      onClick={nextStep}
                      className="btn-primary px-8 py-3 flex items-center gap-2"
                    >
                      Continue
                      <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ─── STEP 2: AMOUNT ─────────────────────────────── */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <h2 className="font-headline-md text-on-surface" style={{ fontSize: '24px', fontWeight: 600 }}>How much would you like to give?</h2>
                  <p className="font-body-md text-on-surface-variant" style={{ fontSize: '16px' }}>100% of your donation goes directly to the home.</p>

                  {/* Frequency toggle */}
                  <div
                    className="flex p-1 bg-surface-container-low"
                    style={{ borderRadius: '2px', border: '1px solid var(--color-outline-variant)' }}
                  >
                    {['once', 'monthly', 'quarterly'].map(freq => (
                      <button
                        key={freq}
                        className={`flex-1 py-2.5 font-label-md capitalize transition-all ${frequency === freq ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
                        style={{ fontSize: '14px', fontWeight: 600, borderRadius: '2px' }}
                        onClick={() => setFrequency(freq as typeof frequency)}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>

                  {/* Amount grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {[500, 1000, 2500, 5000].map(amt => (
                      <button
                        key={amt}
                        onClick={() => { setAmount(amt); setCustomAmount(''); }}
                        className={`py-5 font-headline-md transition-all border-2 ${amount === amt ? 'border-primary bg-primary-fixed/20' : 'border-outline-variant hover:border-outline'}`}
                        style={{ fontSize: '20px', fontWeight: 600, borderRadius: '2px' }}
                      >
                        LKR {amt.toLocaleString()}
                      </button>
                    ))}
                    <div
                      className={`col-span-2 relative border-2 transition-all ${customAmount ? 'border-primary bg-primary-fixed/10' : 'border-outline-variant'}`}
                      style={{ borderRadius: '2px' }}
                    >
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-label-md text-outline" style={{ fontWeight: 600 }}>LKR</span>
                      <input
                        type="number"
                        placeholder="Custom Amount"
                        value={customAmount}
                        onChange={(e) => { setCustomAmount(e.target.value); setAmount(null); }}
                        className="w-full bg-transparent py-5 pl-16 pr-4 outline-none font-headline-md text-on-surface"
                        style={{ fontSize: '20px', fontWeight: 600 }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-dashed border-outline-variant/30">
                    <button onClick={prevStep} className="font-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2" style={{ fontWeight: 600, fontSize: '14px' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span> Back
                    </button>
                    <button
                      disabled={(!amount && !customAmount) || (!!customAmount && parseInt(customAmount) < 100)}
                      onClick={nextStep}
                      className="btn-primary px-8 py-3 flex items-center gap-2"
                    >
                      Continue <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ─── STEP 3: TRANSFER ───────────────────────────── */}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <h2 className="font-headline-md text-on-surface" style={{ fontSize: '24px', fontWeight: 600 }}>Transfer directly to the home</h2>
                  <p className="font-body-md text-on-surface-variant" style={{ fontSize: '16px' }}>Please make your transfer using the details below.</p>

                  {/* Trust callout */}
                  <div
                    className="flex gap-3 p-4"
                    style={{ background: 'color-mix(in srgb, var(--color-tertiary-fixed) 50%, white)', border: '1px solid var(--color-tertiary-fixed-dim)' }}
                  >
                    <span className="material-symbols-outlined text-tertiary shrink-0 mt-0.5" style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>info</span>
                    <div>
                      <p className="font-label-md text-on-tertiary-container mb-0.5" style={{ fontWeight: 700, fontSize: '14px' }}>Why direct bank transfer?</p>
                      <p className="font-body-md text-on-tertiary-container/80 text-xs leading-relaxed" style={{ fontSize: '13px' }}>
                        Money goes directly into the home's own bank account — no middleman, no platform wallet. BeyondCare never touches your funds.
                      </p>
                    </div>
                  </div>

                  {/* Bank details */}
                  <div
                    className="bg-surface-container-lowest paper-shadow p-6 relative"
                    style={{ borderTop: '4px solid var(--color-primary)' }}
                  >
                    {[
                      { label: 'Bank', value: home.bankName },
                      { label: 'Account Name', value: home.bankAccountName },
                      { label: 'Account No.', value: '1234 5678 9012', mono: true },
                      { label: 'Branch', value: 'Colombo Fort' },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between border-b border-dashed border-outline-variant/40 pb-4 mb-4">
                        <span className="font-body-md text-on-surface-variant" style={{ fontSize: '16px' }}>{row.label}</span>
                        <span
                          className="font-body-md text-on-surface"
                          style={{ fontWeight: row.mono ? 700 : 600, fontSize: '16px', fontFamily: row.mono ? 'monospace' : undefined }}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}

                    {/* Reference box */}
                    <div className="bg-error-container/30 border-2 border-dashed border-error p-4" style={{ marginTop: '8px' }}>
                      <p className="font-label-sm text-on-error-container uppercase tracking-wider mb-2" style={{ fontSize: '10px', fontWeight: 700 }}>
                        Crucial: Transfer Reference
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-hand text-error font-bold tracking-wide" style={{ fontSize: '22px', fontFamily: "'Caveat', cursive" }}>
                          BC-{home.id.toUpperCase().split('-')[1]}-DEMO
                        </span>
                        <button onClick={handleCopy} className="text-on-error-container hover:bg-error-container p-2 rounded-full transition-colors">
                          <span className="material-symbols-outlined" style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>content_copy</span>
                        </button>
                      </div>
                      <p className="font-body-md text-on-error-container mt-2" style={{ fontSize: '13px', opacity: 0.9 }}>
                        You MUST include this reference so we can match your transfer.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between gap-4 pt-4 border-t border-dashed border-outline-variant/30">
                    <button onClick={prevStep} className="font-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 order-2 sm:order-1" style={{ fontWeight: 600 }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span> Back
                    </button>
                    <button onClick={nextStep} className="btn-primary px-8 py-3 flex items-center justify-center gap-2 order-1 sm:order-2">
                      I've Made the Transfer <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ─── STEP 4: RECEIPT ────────────────────────────── */}
              {step === 4 && (
                <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <h2 className="font-headline-md text-on-surface" style={{ fontSize: '24px', fontWeight: 600 }}>Upload your receipt</h2>
                  <p className="font-body-md text-on-surface-variant" style={{ fontSize: '16px' }}>Provide proof of transfer so we can verify it with the home.</p>

                  <div>
                    <label className="font-label-sm text-on-surface block mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>Date of Transfer</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" style={{ fontSize: '20px' }}>calendar_month</span>
                      <input
                        type="date"
                        className="w-full pl-12 pr-4 py-4 outline-none font-body-md text-on-surface border-2 border-outline-variant focus:border-primary bg-surface transition-colors"
                        defaultValue={new Date().toISOString().split('T')[0]}
                        style={{ fontSize: '16px', borderRadius: '2px' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-label-sm text-on-surface block mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>Amount Transferred (LKR)</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-label-md text-outline" style={{ fontWeight: 700 }}>LKR</span>
                      <input
                        type="number"
                        className="w-full pl-14 pr-4 py-4 outline-none font-headline-md text-on-surface border-2 border-outline-variant bg-surface"
                        value={amount || customAmount}
                        readOnly
                        style={{ fontSize: '20px', fontWeight: 600, borderRadius: '2px' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-label-sm text-on-surface block mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>Receipt File (Image or PDF)</label>
                    <div
                      className="border-2 border-dashed p-10 text-center relative cursor-pointer transition-all duration-200"
                      style={{
                        borderColor: isDragOver ? 'var(--color-primary)' : receiptFile ? 'var(--color-tertiary)' : 'var(--color-outline-variant)',
                        background: isDragOver ? 'color-mix(in srgb, var(--color-primary-fixed) 30%, white)' : 'var(--color-surface-container-low)',
                        borderRadius: '2px',
                      }}
                      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                      onDragLeave={() => setIsDragOver(false)}
                      onDrop={handleDrop}
                    >
                      <input
                        type="file"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        accept="image/*,application/pdf"
                        onChange={handleFileChange}
                      />
                      <span
                        className="material-symbols-outlined mb-4 transition-colors"
                        style={{
                          fontSize: '48px',
                          color: isDragOver ? 'var(--color-primary)' : receiptFile ? 'var(--color-tertiary)' : 'var(--color-outline)',
                          display: 'block',
                        }}
                      >
                        upload_file
                      </span>
                      {receiptFile
                        ? <p className="font-headline-md text-tertiary" style={{ fontSize: '16px', fontWeight: 600 }}>{receiptFile.name}</p>
                        : isDragOver
                          ? <p className="font-headline-md text-primary" style={{ fontSize: '16px', fontWeight: 600 }}>Drop it here!</p>
                          : (
                            <div>
                              <p className="font-headline-md text-on-surface" style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>Drop your receipt here or click to browse</p>
                              <p className="font-label-sm text-on-surface-variant uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>PNG, JPG, PDF up to 5MB</p>
                            </div>
                          )
                      }
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between gap-4 pt-4 border-t border-dashed border-outline-variant/30">
                    <button onClick={prevStep} className="font-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 order-2 sm:order-1" style={{ fontWeight: 600 }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span> Back
                    </button>
                    <button
                      disabled={!receiptFile}
                      onClick={nextStep}
                      className="btn-primary px-8 py-3 flex items-center justify-center gap-2 order-1 sm:order-2"
                    >
                      Submit Receipt <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ─── STEP 5: CONFIRMATION ───────────────────────── */}
              {step === 5 && (
                <motion.div key="step5" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8 space-y-6">
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
                    className="w-24 h-24 rounded-full flex items-center justify-center mx-auto hand-drawn-border"
                    style={{ background: 'var(--color-primary-fixed)' }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--color-on-primary-fixed)', fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                  </motion.div>

                  <div>
                    <h2 className="font-headline-lg text-on-surface mb-2" style={{ fontSize: '32px', fontWeight: 600 }}>Receipt Submitted! 🎉</h2>
                    <p className="font-body-md text-on-surface-variant max-w-sm mx-auto" style={{ fontSize: '16px', lineHeight: '1.5' }}>
                      Thank you. Our team will confirm the transfer with {home.name} within 2–3 business days.
                    </p>
                  </div>

                  {/* Confirmation details */}
                  <div
                    className="bg-surface-container-low p-6 text-left max-w-sm mx-auto paper-layer"
                    style={{ border: '1px solid var(--color-outline-variant)' }}
                  >
                    {[
                      { label: 'Reference', value: 'BC-2026-001234', mono: true },
                      { label: 'Amount', value: `LKR ${amount || customAmount} (${frequency})` },
                      { label: 'Status', value: 'Pending Review', highlight: true },
                    ].map(row => (
                      <div key={row.label} className="flex justify-between mb-2 last:mb-0">
                        <span className="font-body-md text-on-surface-variant text-sm" style={{ fontSize: '14px' }}>{row.label}</span>
                        {row.highlight
                          ? (
                            <span
                              className="font-label-sm uppercase px-2 py-0.5"
                              style={{ background: 'var(--color-secondary-fixed)', color: 'var(--color-on-secondary-fixed-variant)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.05em', borderRadius: '2px' }}
                            >
                              {row.value}
                            </span>
                          )
                          : (
                            <span
                              className="font-body-md font-bold text-sm"
                              style={{ fontSize: '14px', fontFamily: row.mono ? 'monospace' : undefined }}
                            >
                              {row.value}
                            </span>
                          )
                        }
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 flex flex-col gap-3 max-w-sm mx-auto">
                    <button onClick={() => router.push('/dashboard')} className="btn-primary w-full py-3.5 justify-center">
                      Back to Dashboard
                    </button>
                    <button
                      onClick={() => router.push('/dashboard/giving')}
                      className="btn-secondary w-full py-3 justify-center"
                    >
                      View Giving History
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

      </main>
    </div>
  );
}
