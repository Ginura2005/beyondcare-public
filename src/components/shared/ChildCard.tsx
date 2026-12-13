'use client';
import Link from 'next/link';
import { Child } from '@/lib/data';
import { motion } from 'framer-motion';

interface ChildCardProps {
  child: Child;
  homeId: string;
  index?: number;
}

export default function ChildCard({ child, homeId, index = 0 }: ChildCardProps) {
  const baseRotation = index % 2 === 0 ? -1 : 1.5;
  
  return (
    <Link href={`/dashboard/give/${homeId}?child=${child.id}`} className="block group h-full">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        whileHover={{ scale: 1.05, rotate: 0 }}
        className="bg-surface-container-lowest p-4 hand-drawn-border paper-shadow flex flex-col items-center text-center transition-shadow h-full"
        style={{ transform: `rotate(${baseRotation}deg)` }}
      >
        <div 
          className="w-16 h-16 rounded-full mb-3 flex items-center justify-center hand-drawn-border"
          style={{ 
            background: `var(--color-${index % 3 === 0 ? 'secondary' : index % 3 === 1 ? 'tertiary' : 'primary'}-container)`,
            color: `var(--color-on-${index % 3 === 0 ? 'secondary' : index % 3 === 1 ? 'tertiary' : 'primary'}-container)`
          }}
        >
          <span className="font-headline-lg" style={{ fontSize: '24px' }}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        
        <h4 className="font-headline-md text-on-surface mb-1" style={{ fontSize: '18px', fontWeight: 600 }}>
          Protected support reference
        </h4>
        <div className="font-label-sm text-on-surface-variant mb-3 uppercase tracking-wider" style={{ fontSize: '11px', fontWeight: 700 }}>
          Available after verification
        </div>
        
        <div className="flex flex-wrap justify-center gap-1 mt-auto">
          {child.interestTags.slice(0, 2).map(tag => (
            <span key={tag} className="bg-surface-container-high px-2 py-0.5 rounded font-label-sm text-on-surface-variant" style={{ fontSize: '10px' }}>
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </Link>
  );
}
