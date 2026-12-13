'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Users, Heart, Image as ImageIcon, CheckCircle, LogOut, PenLine, X, Tag, Send } from 'lucide-react';
import Link from 'next/link';

const UPDATE_TAGS = ['Education', 'Health', 'Wellbeing', 'Reunification', 'Activities', 'General'];

export default function ManagerDashboardPage() {
  const [composerOpen, setComposerOpen] = useState(false);
  const [updateText, setUpdateText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (tag: string) =>
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);

  const handleSubmit = () => {
    if (!updateText.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setComposerOpen(false);
      setUpdateText('');
      setSelectedTags([]);
    }, 2200);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">

      {/* Desktop Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r shrink-0 p-6 flex-col hidden md:flex">
        <div className="mb-10">
          <h2 className="text-xl font-black font-heading text-gray-900">Manager Portal</h2>
          <p className="text-xs text-gray-400 mt-1">Sevana Children&apos;s Home</p>
        </div>

        <nav className="space-y-1 flex-1">
          {[
            { href: '/manager', icon: LayoutDashboard, label: 'Dashboard', active: true },
            { href: '/manager/children', icon: Users, label: 'Manage Children', active: false },
            { href: '/manager/updates', icon: ImageIcon, label: 'Post Update', active: false },
            { href: '/manager/donations', icon: Heart, label: 'Donations', active: false },
          ].map(({ href, icon: Icon, label, active }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 relative"
              style={{
                color: active ? 'hsl(205,69%,42%)' : 'hsl(210,14%,48%)',
                background: active ? 'hsl(205,100%,94%)' : 'transparent',
              }}
            >
              {active && (
                <span
                  className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full"
                  style={{ background: 'hsl(205,69%,50%)' }}
                />
              )}
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="pt-6 border-t mt-auto">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors w-full text-left text-sm font-medium">
            <LogOut className="w-5 h-5" /> Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-auto">
        {/* Header */}
        <header className="mb-8 flex flex-wrap gap-4 items-start justify-between">
          <div>
            <h1 className="text-3xl font-black font-heading text-gray-900">Sevana Children&apos;s Home</h1>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: 'hsl(205,100%,94%)', color: 'hsl(205,69%,42%)' }}>
                <CheckCircle className="w-3.5 h-3.5" /> Verified Profile
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: 'hsl(152,68%,93%)', color: 'hsl(152,45%,36%)' }}>
                Reunification Active
              </span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setComposerOpen(o => !o)}
            className="btn-primary inline-flex items-center gap-2 px-6 py-2.5"
          >
            <PenLine className="w-4 h-4" />
            Post New Update
          </motion.button>
        </header>

        {/* Inline Update Composer */}
        <AnimatePresence>
          {composerOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-white rounded-2xl border shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <PenLine className="w-4 h-4 text-blue-500" />
                    Write an update for your supporters
                  </h3>
                  <button onClick={() => setComposerOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center py-8 text-center"
                  >
                    <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3" style={{ background: 'hsl(152,68%,93%)' }}>
                      <CheckCircle className="w-7 h-7" style={{ color: 'hsl(152,45%,42%)' }} />
                    </div>
                    <h4 className="font-bold text-gray-900">Update submitted!</h4>
                    <p className="text-sm text-gray-500 mt-1">Our team will review it within 24 hours.</p>
                  </motion.div>
                ) : (
                  <>
                    <textarea
                      value={updateText}
                      onChange={e => setUpdateText(e.target.value)}
                      placeholder="Share what's been happening at the home recently — a milestone, a learning moment, a new activity…"
                      rows={5}
                      className="w-full rounded-xl border border-gray-200 p-4 text-sm text-gray-700 resize-none outline-none focus:border-blue-400 transition-colors mb-4"
                      style={{ fontFamily: 'var(--font-body)', lineHeight: 1.7 }}
                    />

                    {/* Tags */}
                    <div className="mb-5">
                      <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5" /> Add tags
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {UPDATE_TAGS.map(tag => (
                          <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className="px-3 py-1 rounded-full text-xs font-bold transition-all duration-200"
                            style={{
                              background: selectedTags.includes(tag) ? 'hsl(205,69%,50%)' : 'hsl(205,100%,95%)',
                              color: selectedTags.includes(tag) ? 'white' : 'hsl(205,50%,50%)',
                              border: '1px solid',
                              borderColor: selectedTags.includes(tag) ? 'hsl(205,69%,50%)' : 'hsl(205,80%,88%)',
                            }}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <p className="text-xs text-gray-400">
                        {updateText.length}/500 characters · Update will be reviewed before publishing
                      </p>
                      <button
                        onClick={handleSubmit}
                        disabled={!updateText.trim()}
                        className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                        Submit for Review
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Profile Completeness */}
        <div className="bg-white rounded-2xl border shadow-sm p-6 mb-8">
          <div className="flex justify-between items-end mb-3">
            <div>
              <h3 className="font-bold text-gray-900">Profile Completeness</h3>
              <p className="text-sm text-gray-400 mt-0.5">Complete your profile to build more trust.</p>
            </div>
            <span className="text-2xl font-black" style={{ color: 'hsl(205,69%,45%)' }}>78%</span>
          </div>
          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, hsl(205,69%,52%) 0%, hsl(240,55%,65%) 100%)' }}
              initial={{ width: 0 }}
              animate={{ width: '78%' }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />
          </div>
          <div className="flex gap-4 mt-3">
            {['Add bank details', 'Upload DPCCS cert'].map(item => (
              <span key={item} className="text-xs text-amber-600 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Children in Care', value: '18', color: 'hsl(205,69%,50%)', bg: 'hsl(205,100%,95%)', icon: Users },
            { label: 'Active Supporters', value: '142', color: 'hsl(240,55%,58%)', bg: 'hsl(240,67%,96%)', icon: Heart },
            { label: 'Confirmed This Month', value: 'LKR 42.5k', color: 'hsl(152,45%,42%)', bg: 'hsl(152,68%,94%)', icon: CheckCircle },
            { label: 'Reunified This Year', value: '4', color: 'hsl(18,75%,52%)', bg: 'hsl(18,100%,95%)', icon: LayoutDashboard },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl border shadow-sm overflow-hidden"
            >
              <div className="h-1 w-full" style={{ background: card.color }} />
              <div className="p-5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: card.bg }}>
                  <card.icon className="w-4 h-4" style={{ color: card.color }} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium leading-tight">{card.label}</p>
                  <p className="text-2xl font-black font-heading mt-0.5" style={{ color: card.color }}>{card.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Verified Donations */}
          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
            <div className="p-5 border-b">
              <h2 className="font-bold text-lg">Recent Verified Donations</h2>
            </div>
            <div className="p-5 space-y-3">
              {[
                { ref: 'Asel · 6–8 yrs', amount: 'LKR 2,500', when: 'Confirmed today' },
                { ref: 'General Support', amount: 'LKR 1,000', when: 'Confirmed yesterday' },
              ].map((d, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'hsl(152,68%,97%)', border: '1px solid hsl(152,55%,88%)' }}>
                  <div>
                    <p className="font-bold text-sm text-gray-900">Anonymous Supporter</p>
                    <p className="text-xs text-gray-400 mt-0.5">Ref: {d.ref}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm" style={{ color: 'hsl(152,45%,36%)' }}>{d.amount}</p>
                    <p className="text-xs text-gray-400">{d.when}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Updates Status */}
          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
            <div className="p-5 border-b">
              <h2 className="font-bold text-lg">Updates Status</h2>
            </div>
            <div className="p-5">
              <div className="p-4 border rounded-xl mb-4 relative" style={{ background: 'hsl(42,100%,97%)', borderColor: 'hsl(42,90%,82%)' }}>
                <span className="absolute top-3 right-3 text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: 'hsl(42,90%,88%)', color: 'hsl(42,70%,36%)' }}>
                  Pending Review
                </span>
                <p className="text-sm text-gray-700 pr-28 line-clamp-2">The children enjoyed a wonderful art therapy session today thanks to your educational support...</p>
                <p className="text-xs text-gray-400 mt-2">Submitted today</p>
              </div>

              <div className="p-5 rounded-xl text-center" style={{ background: 'hsl(205,100%,97%)', border: '1px solid hsl(205,80%,88%)' }}>
                <ImageIcon className="w-7 h-7 text-blue-400 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900 text-sm mb-1">Engage your supporters</h4>
                <p className="text-xs text-gray-400 mb-3">Regular updates build trust and encourage ongoing support.</p>
                <button
                  onClick={() => setComposerOpen(true)}
                  className="text-sm font-bold py-2 px-5 rounded-xl transition-all duration-200"
                  style={{ background: 'white', color: 'hsl(205,69%,45%)', border: '1.5px solid hsl(205,80%,84%)', boxShadow: '0 2px 8px rgba(59,130,196,0.12)' }}
                >
                  Write an Update
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
