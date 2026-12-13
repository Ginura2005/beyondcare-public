'use client';
import { motion } from 'framer-motion';

interface UpdateCardProps {
  update: {
    id: string;
    body: string;
    date: string;
  };
  homeName: string;
}

export default function UpdateCard({ update, homeName }: UpdateCardProps) {
  // Format date deterministically for SSR hydration safety
  const dateObj = new Date(update.date);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedDate = `${months[dateObj.getUTCMonth()]} ${dateObj.getUTCDate()}, ${dateObj.getUTCFullYear()}`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4, rotate: 1 }}
      className="polaroid relative transition-shadow duration-300 hover:shadow-[0_8px_20px_rgba(74,74,74,0.12)]"
    >
      {/* Washi tape at top */}
      <div className="washi-tape" style={{ transform: 'translateX(-50%) rotate(2deg)' }}></div>
      
      {/* Photo representation */}
      <div 
        className="w-full flex items-center justify-center mb-4" 
        style={{ height: '220px', background: 'var(--color-surface-container)' }}
      >
        <span 
          className="material-symbols-outlined" 
          style={{ fontSize: '48px', color: 'var(--color-outline)', opacity: 0.4, fontVariationSettings: "'FILL' 1" }}
        >
          photo_camera
        </span>
      </div>

      <div className="flex flex-col">
        <h4 
          className="font-headline-md text-secondary opacity-80 mb-1" 
          style={{ fontFamily: "'Caveat', cursive", fontSize: '20px' }}
        >
          {homeName}
        </h4>
        <span className="font-label-sm text-on-surface-variant mb-3 uppercase tracking-wider" style={{ fontSize: '11px', opacity: 0.7 }}>
          {formattedDate}
        </span>
        <p className="font-body-md text-on-surface-variant text-sm line-clamp-4" style={{ lineHeight: '1.5' }}>
          {update.body}
        </p>
      </div>
    </motion.div>
  );
}
