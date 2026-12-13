'use client';
import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { createGiving } from '../actions';

type SupportType = 'general' | 'child';
type Frequency = 'once' | 'monthly' | 'quarterly';
const FREQUENCIES: Frequency[] = ['once', 'monthly', 'quarterly'];
type Home = any;

export default function GiveFlowPage({ params }: { params: Promise<{ homeId: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  
  const [home, setHome] = useState<Home | null>(null);
  const [childrenRefs, setChildrenRefs] = useState<{id: string, support_reference: string}[]>([]);
  const [loadingHome, setLoadingHome] = useState(true);

  const [step, setStep] = useState(1);
  const [supportType, setSupportType] = useState<SupportType | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [amount, setAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('monthly');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchHome = async () => {
      const supabase = createClient();
      const { data: homeData } = await supabase.from('homes').select('*').eq('id', resolvedParams.homeId).single();
      const { data: refsData } = await supabase.from('child_support_references').select('*').eq('home_id', resolvedParams.homeId);
      
      setHome(homeData);
      if (refsData) {
        setChildrenRefs(refsData);
      }
      setLoadingHome(false);
    };
    fetchHome();
  }, [resolvedParams.homeId]);

  if (loadingHome) return <div className="p-8 text-center">Loading...</div>;
  if (!home) return <div className="p-8 text-center text-red-500">Home not found</div>;

  const nextStep = () => setStep(s => Math.min(5, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleSubmitReceipt = async () => {
    setIsSubmitting(true);
    const finalAmount = amount || (customAmount ? parseInt(customAmount) : 0);
    
    // In a real app we'd upload the receipt file to Supabase Storage here
    // For now we just create the giving commitment
    
    const result = await createGiving(
      home.id, 
      finalAmount, 
      frequency, 
      supportType === 'child' ? selectedChildId : null
    );
    
    setIsSubmitting(false);
    
    if (result.error) {
      alert('Error: ' + result.error);
      return;
    }
    
    nextStep();
  };

  const STEP_LABELS = ['Choose', 'Amount', 'Transfer', 'Receipt', 'Done'];

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col paper-grain selection:bg-primary-container selection:text-on-primary-container">
      {/* Minimal Header */}
      <header className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6 flex justify-center border-b border-dashed border-outline-variant/30">
        <Link href="/" className="font-headline-lg text-primary tracking-tight text-2xl">
          BeyondCare
        </Link>
      </header>

      <main className="flex-grow w-full max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
        <div className="text-center mb-10 md:mb-16">
          <h1 className="font-headline-lg text-on-surface mb-2 tracking-tight text-3xl">Make an Impact</h1>
          <p className="font-body-md text-on-surface-variant">
            Your contribution helps us provide warmth and care to <strong>{home.name}</strong>.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="relative flex justify-between items-center mb-12 md:mb-16 max-w-lg mx-auto">
          <div className="absolute inset-0 flex items-center z-0 px-6">
            <div className="w-full h-0.5 bg-outline-variant border-t border-dashed border-outline-variant"></div>
          </div>
          
          {STEP_LABELS.map((label, i) => {
            const stepNum = i + 1;
            const isActive = step === stepNum;
            const isPast = step > stepNum;
            
            return (
              <div key={label} className="relative z-10 flex flex-col items-center gap-2 bg-background px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-label-sm text-xs border-2 ${
                  isActive ? 'border-primary bg-primary-container text-on-primary-container' : 
                  isPast ? 'border-primary bg-primary text-on-primary' : 
                  'border-outline-variant bg-surface text-on-surface-variant'
                }`}>
                  {isPast ? <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span> : stepNum}
                </div>
                <span className={`font-label-sm text-xs hidden sm:block ${isActive || isPast ? 'text-primary' : 'text-on-surface-variant'}`}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Content Card */}
        <div className="bg-surface-container-lowest paper-shadow hand-drawn-border p-6 md:p-10 mb-8 transform -rotate-[0.5deg]">
          <div style={{ transform: 'rotate(0.5deg)' }}>
            
            {/* STEP 1 */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="font-headline-md text-on-surface mb-6 text-2xl">How would you like to help?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
                  {/* General */}
                  <div 
                    onClick={() => { setSupportType('general'); setSelectedChildId(null); }}
                    className={`p-5 cursor-pointer rounded-lg border-2 transition-all ${
                      supportType === 'general' ? 'border-primary bg-primary-fixed/20' : 'border-outline-variant hover:border-outline'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="material-symbols-outlined text-primary text-3xl">family_home</span>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${supportType === 'general' ? 'border-primary' : 'border-outline-variant'}`}>
                        {supportType === 'general' && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                      </div>
                    </div>
                    <h3 className="font-label-md text-on-surface mb-1">Support {home.name} Generally</h3>
                    <p className="font-body-md text-on-surface-variant text-sm">Funds go toward food, utilities, and urgent needs for all children.</p>
                  </div>
                  
                  {/* Specific child */}
                  <div 
                    onClick={() => setSupportType('child')}
                    className={`p-5 cursor-pointer rounded-lg border-2 transition-all ${
                      supportType === 'child' ? 'border-primary bg-primary-fixed/20' : 'border-outline-variant hover:border-outline'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="material-symbols-outlined text-secondary text-3xl">face</span>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${supportType === 'child' ? 'border-primary' : 'border-outline-variant'}`}>
                        {supportType === 'child' && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                      </div>
                    </div>
                    <h3 className="font-label-md text-on-surface mb-1">Support a specific child</h3>
                    <p className="font-body-md text-on-surface-variant text-sm">Choose a protected reference. Names, images, ages, and direct contact details are never shown.</p>
                    
                    {supportType === 'child' && (
                      <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-dashed border-outline-variant">
                        {childrenRefs.length > 0 ? childrenRefs.map((child, index) => (
                          <div 
                            key={child.id}
                            onClick={(e) => { e.stopPropagation(); setSelectedChildId(child.id); }}
                            className={`p-2 text-center cursor-pointer rounded border-2 transition-all ${
                              selectedChildId === child.id ? 'border-primary bg-primary-fixed/30' : 'border-outline-variant hover:border-outline'
                            }`}
                          >
                            <div className="text-xl text-on-surface" style={{ fontFamily: "'Caveat', cursive" }}>{child.support_reference}</div>
                            <div className="font-label-sm text-on-surface-variant text-[11px]">Private support pathway</div>
                          </div>
                        )) : (
                          <div className="col-span-2 text-center text-sm text-on-surface-variant italic py-2">
                            Only verified deeper-engagement patrons can view child support references.
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end mt-8">
                  <button 
                    disabled={!supportType || (supportType === 'child' && !selectedChildId)}
                    onClick={nextStep}
                    className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-md flex items-center gap-2 hover:bg-surface-tint disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="animate-fade-in space-y-6">
                <h2 className="font-headline-md text-on-surface text-2xl">How much would you like to give?</h2>
                <p className="font-body-md text-on-surface-variant">100% of your donation goes directly to the home.</p>
                
                <div className="flex p-1 bg-surface-container-low border border-outline-variant rounded-md">
                  {FREQUENCIES.map(freq => (
                    <button 
                      key={freq}
                      onClick={() => setFrequency(freq)}
                      className={`flex-1 py-2.5 font-label-md capitalize transition-all rounded ${
                        frequency === freq ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[500, 1000, 2500, 5000].map(amt => (
                    <button 
                      key={amt}
                      onClick={() => { setAmount(amt); setCustomAmount(''); }}
                      className={`py-5 font-headline-md text-xl border-2 rounded-lg transition-all ${
                        amount === amt ? 'border-primary bg-primary-fixed/20' : 'border-outline-variant hover:border-outline'
                      }`}
                    >
                      LKR {amt.toLocaleString()}
                    </button>
                  ))}
                  <div className={`col-span-2 relative border-2 rounded-lg transition-all ${customAmount ? 'border-primary bg-primary-fixed/10' : 'border-outline-variant'}`}>
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-label-md text-outline">LKR</span>
                    <input 
                      type="number" 
                      placeholder="Custom Amount" 
                      value={customAmount}
                      onChange={(e) => { setCustomAmount(e.target.value); setAmount(null); }}
                      className="w-full bg-transparent py-5 pl-16 pr-4 outline-none font-headline-md text-on-surface text-xl"
                    />
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-dashed border-outline-variant/30">
                  <button onClick={prevStep} className="font-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">arrow_back</span> Back
                  </button>
                  <button 
                    disabled={(!amount && !customAmount)}
                    onClick={nextStep}
                    className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-md flex items-center gap-2 hover:bg-surface-tint disabled:opacity-50"
                  >
                    Continue <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="animate-fade-in space-y-6">
                <h2 className="font-headline-md text-on-surface text-2xl">Prototype transfer details</h2>
                <p className="font-body-md text-on-surface-variant">These are mock details for testing the experience. Do not send money.</p>
                
                <div className="bg-surface-container-lowest p-6 border-t-4 border-t-primary paper-shadow relative">
                  {[
                    { label: 'Bank', value: `${home.bankName} (demo)` },
                    { label: 'Account Name', value: `${home.bankAccountName} (demo)` },
                    { label: 'Account No.', value: 'DEMO — no transfer', mono: true },
                    { label: 'Branch', value: 'Demo branch' },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between border-b border-dashed border-outline-variant/40 pb-4 mb-4">
                      <span className="font-body-md text-on-surface-variant">{row.label}</span>
                      <span className={`font-body-md text-on-surface ${row.mono ? 'font-mono font-bold' : 'font-semibold'}`}>{row.value}</span>
                    </div>
                  ))}

                  <div className="bg-error-container/30 border-2 border-dashed border-error p-4 mt-2">
                    <p className="font-label-sm text-on-error-container uppercase tracking-wider mb-2 text-[10px]">
                      Crucial: Transfer Reference
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-error font-bold tracking-wide text-2xl" style={{ fontFamily: "'Caveat', cursive" }}>
                        BC-{home.id.toUpperCase().split('-')[1]}-DEMO
                      </span>
                    </div>
                    <p className="font-body-md text-on-error-container mt-2 text-sm opacity-90">
                      Keep this reference for the prototype flow. It does not initiate or confirm a payment.
                    </p>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-dashed border-outline-variant/30">
                  <button onClick={prevStep} className="font-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">arrow_back</span> Back
                  </button>
                  <button onClick={nextStep} className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-md flex items-center gap-2 hover:bg-surface-tint">
                    Continue with demo receipt <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="animate-fade-in space-y-6">
                <h2 className="font-headline-md text-on-surface text-2xl">Attach a demo receipt</h2>
                
                <div>
                  <label className="font-label-sm text-on-surface block mb-2 uppercase tracking-wider text-xs">Date of Transfer</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">calendar_month</span>
                    <input type="date" className="w-full pl-12 pr-4 py-4 border-2 border-outline-variant rounded-md" defaultValue="" />
                  </div>
                </div>
                
                <div>
                  <label className="font-label-sm text-on-surface block mb-2 uppercase tracking-wider text-xs">Receipt File (Image or PDF)</label>
                  <div className="border-2 border-dashed border-outline-variant p-10 text-center rounded-md bg-surface-container-low relative">
                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => setReceiptFile(e.target.files?.[0] || null)} />
                    <span className="material-symbols-outlined mb-4 text-5xl text-outline">upload_file</span>
                    {receiptFile ? (
                      <p className="font-headline-md text-primary text-lg">{receiptFile.name}</p>
                    ) : (
                      <>
                        <p className="font-headline-md text-on-surface text-lg mb-1">Click to browse</p>
                        <p className="font-label-sm text-on-surface-variant uppercase text-xs">PNG, JPG, PDF up to 5MB</p>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-dashed border-outline-variant/30">
                  <button onClick={prevStep} className="font-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">arrow_back</span> Back
                  </button>
                  <button disabled={!receiptFile} onClick={handleSubmitReceipt} className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-md flex items-center gap-2 hover:bg-surface-tint disabled:opacity-50">
                    Record Demo Receipt <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5 */}
            {step === 5 && (
              <div className="animate-fade-in text-center py-8 space-y-6">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto bg-primary-fixed hand-drawn-border">
                  <span className="material-symbols-outlined text-5xl text-on-primary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
                <div>
                  <h2 className="font-headline-lg text-on-surface mb-2 text-3xl">Demo receipt recorded</h2>
                  <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">This is a prototype confirmation. No transfer was made and no payment is being processed.</p>
                </div>
                <div className="pt-8">
                  <button onClick={() => router.push('/dashboard')} className="bg-primary text-on-primary w-full max-w-sm py-3.5 rounded-lg font-label-md">
                    Back to Dashboard
                  </button>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </main>
    </div>
  );
}
