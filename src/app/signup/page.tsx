'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { signup } from '@/app/auth/actions';
import { createClient } from '@/utils/supabase/client';

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    const formData = new FormData(e.currentTarget);
    const result = await signup(formData);
    
    if (result?.error) {
      setError(result.error);
    } else if (result?.success) {
      setSuccess(result.message || 'Check your email to verify your account.');
    }
    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      }
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex bg-background paper-grain">
      {/* Left panel - illustration */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between p-12 relative overflow-hidden bg-surface-container-lowest">
        {/* Neon radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-secondary-container via-transparent to-transparent opacity-60"></div>
        
        <Link href="/" className="relative z-10 flex items-center gap-3 w-fit group">
          <Image 
            src="/logo.png" 
            alt="BeyondCare Logo" 
            width={40} 
            height={40} 
            className="group-hover:brightness-125 transition-all drop-shadow-md group-hover:neon-glow-btn rounded-full" 
          />
          <span className="font-headline-lg text-primary tracking-tight group-hover:neon-glow-text transition-all" style={{ fontSize: '28px' }}>BeyondCare</span>
        </Link>
        
        <div className="relative z-10 max-w-md">
          <h1 className="font-display-lg text-on-surface mb-6 leading-tight text-5xl">
            Join a community that cares.
          </h1>
          <p className="font-body-lg text-on-surface-variant text-lg">
            Create an account to support verified children's homes, see regular updates, and know exactly where your money goes.
          </p>
        </div>
        
        <div className="relative z-10">
          <div className="polaroid w-fit transform -rotate-3 hand-drawn-border">
            <div className="w-64 h-48 bg-surface-container flex items-center justify-center hand-drawn-border-dashed border-outline-variant mb-4">
              <span className="material-symbols-outlined text-tertiary neon-glow-text" style={{ fontSize: '64px', fontVariationSettings: "'FILL' 1" }}>handshake</span>
            </div>
            <div className="font-headline-md text-on-surface text-center opacity-80" style={{ fontSize: '18px', fontFamily: "'Caveat', cursive" }}>
              Make a real impact
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 overflow-y-auto z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-surface p-10 hand-drawn-border shadow-[0_10px_40px_rgba(0,0,0,0.5)] my-auto relative"
        >
          {/* Mobile logo */}
          <Link href="/" className="lg:hidden flex items-center justify-center gap-2 mb-10 group">
            <Image 
              src="/logo.png" 
              alt="BeyondCare Logo" 
              width={40} 
              height={40} 
              className="group-hover:brightness-125 transition-all drop-shadow-md group-hover:neon-glow-btn rounded-full" 
            />
            <span className="font-headline-lg text-primary tracking-tight group-hover:neon-glow-text transition-all" style={{ fontSize: '28px' }}>BeyondCare</span>
          </Link>

          <h2 className="font-headline-lg text-on-surface mb-2 text-3xl text-center lg:text-left">Join BeyondCare</h2>
          <p className="font-body-md text-on-surface-variant mb-10 text-center lg:text-left">Create your free account</p>

          {success ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="text-center py-8"
            >
              <div className="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-6 hand-drawn-border shadow-[0_0_20px_rgba(57,255,186,0.3)]">
                <span className="material-symbols-outlined text-primary neon-glow-text" style={{ fontSize: '40px' }}>mark_email_read</span>
              </div>
              <h3 className="font-headline-lg text-on-surface mb-4">Check your email</h3>
              <p className="font-body-md text-on-surface-variant mb-8">{success}</p>
              <Link href="/login" className="bg-primary text-on-primary px-8 py-3 hand-drawn-border font-label-md neon-glow-btn inline-block">
                Go to Login
              </Link>
            </motion.div>
          ) : (
            <>
              {error && (
                <div className="mb-6 p-4 bg-error-container text-on-error-container text-sm rounded-lg hand-drawn-border border-error shadow-[0_0_15px_rgba(255,107,138,0.2)] flex items-start gap-3">
                  <span className="material-symbols-outlined text-error">error</span>
                  <span className="mt-0.5">{error}</span>
                </div>
              )}
              
              <button 
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full bg-surface-container-high border-2 border-outline-variant text-on-surface font-label-md py-3 px-4 hand-drawn-border flex items-center justify-center gap-3 hover:border-primary transition-colors mb-8 group disabled:opacity-70"
              >
                {loading ? (
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                ) : (
                  <svg viewBox="0 0 24 24" className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="currentColor"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="currentColor"/>
                  </svg>
                )}
                Sign up with Google
              </button>

              <div className="flex items-center gap-4 mb-8 opacity-60">
                <div className="flex-1 border-t-2 border-dashed border-outline-variant"></div>
                <span className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[10px]">OR</span>
                <div className="flex-1 border-t-2 border-dashed border-outline-variant"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-error-container text-on-error-container text-sm rounded-lg hand-drawn-border border-error shadow-[0_0_15px_rgba(255,107,138,0.2)] flex items-start gap-3">
                    <span className="material-symbols-outlined text-error">error</span>
                    <span className="mt-0.5">{error}</span>
                  </div>
                )}
                
                <div>
                  <label className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>Full Name</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant w-5 h-5">person</span>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="e.g. Amara Silva"
                      className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface placeholder:text-outline-variant hand-drawn-border outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>Email Address</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant w-5 h-5">mail</span>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface placeholder:text-outline-variant hand-drawn-border outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>Password</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant w-5 h-5">lock</span>
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      name="password"
                      placeholder="Create a strong password"
                      className="w-full pl-10 pr-10 py-3 bg-surface-container-low border-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface placeholder:text-outline-variant hand-drawn-border outline-none transition-colors"
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-1 w-4 h-4 bg-surface-container-high border-outline-variant text-primary focus:ring-primary rounded" required />
                    <span className="font-body-md text-on-surface-variant text-sm">
                      I agree to the <Link href="/terms" className="text-primary hover:neon-glow-text transition-all">Terms of Service</Link> and <Link href="/safeguarding" className="text-primary hover:neon-glow-text transition-all">Safeguarding Policy</Link>.
                    </span>
                  </label>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-primary text-on-primary font-label-md text-lg hand-drawn-border neon-glow-btn hover:bg-surface-tint transition-all disabled:opacity-70 flex items-center justify-center gap-2 mt-8"
                >
                  {loading ? (
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </form>

              <p className="text-center mt-10 font-body-md text-on-surface-variant">
                Already have an account? <Link href="/login" className="text-primary font-bold hover:neon-glow-text transition-all">Sign in</Link>
              </p>
            </>
          )}
        </motion.div>
      </div>
    </main>
  );
}
