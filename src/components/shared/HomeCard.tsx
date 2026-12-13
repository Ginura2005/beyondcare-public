'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface HomeCardProps {
  home: any;
  index?: number;
}

export default function HomeCard({ home, index = 0 }: HomeCardProps) {
  // Determine if it should be the blue sticky note variant (every other card, or based on index)
  const isBlue = index % 2 !== 0;
  
  return (
    <Link href={`/homes/${home.id}`} className="block group">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ scale: 1.02, rotate: isBlue ? 1 : -1 }}
        className={`sticky-note ${isBlue ? 'blue' : ''} p-6 pencil-shade flex flex-col h-full transition-shadow duration-300`}
      >
        {/* Washi tape at top */}
        <div className="washi-tape" style={{ transform: `translateX(-50%) rotate(${isBlue ? '4' : '-2'}deg)` }}></div>
        
        {/* Placeholder image representation */}
        <div 
          className="w-full flex items-center justify-center mb-6 hand-drawn-border-dashed" 
          style={{ height: '180px', background: 'var(--color-surface-container)' }}
        >
          <span 
            className="material-symbols-outlined neon-glow-text" 
            style={{ fontSize: '64px', color: isBlue ? 'var(--color-tertiary)' : 'var(--color-secondary)', opacity: 0.8, fontVariationSettings: "'FILL' 1" }}
          >
            {isBlue ? 'face' : 'favorite'}
          </span>
        </div>

        <div className="flex flex-col flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-headline-md text-on-surface" style={{ fontSize: '20px', lineHeight: '1.2' }}>
              {home.name}
            </h3>
            {home.verified_at && (
              <span className="bg-surface text-on-surface px-2 py-0.5 hand-drawn-border flex items-center gap-1 shrink-0" style={{ fontSize: '10px', fontWeight: 700 }}>
                <span className="material-symbols-outlined" style={{ fontSize: '12px', fontVariationSettings: "'FILL' 1" }}>verified</span>
                Verified
              </span>
            )}
          </div>
          
          <p className="font-body-md text-on-surface-variant text-sm mb-4 line-clamp-3" style={{ fontSize: '14px', lineHeight: '1.5' }}>
            {home.story.split('\n')[0]}
          </p>
          
          <div className="flex flex-wrap gap-2 mt-auto mb-4">
            {home.needs?.slice(0, 2).map((cat: string) => (
              <span key={cat} className="bg-surface/50 text-on-surface-variant px-2 py-0.5 hand-drawn-border" style={{ fontSize: '11px', fontWeight: 700 }}>
                {cat}
              </span>
            ))}
            <span className="bg-surface/50 text-on-surface-variant px-2 py-0.5 hand-drawn-border" style={{ fontSize: '11px', fontWeight: 700 }}>
              {home.district}
            </span>
          </div>
          
          <div className="flex items-center gap-1 font-label-md text-on-surface group-hover:text-primary transition-colors mt-2" style={{ fontSize: '14px' }}>
            View Details
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ fontSize: '18px' }}>arrow_forward</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
