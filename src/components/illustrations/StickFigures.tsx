'use client';

import { motion } from 'framer-motion';

// ─────────────────────────────────────────────────────────────
// Shared helpers
// ─────────────────────────────────────────────────────────────

/** Very slight wobble to a number — gives the "hand-drawn" feel */
function w(n: number, amp = 1.2): number {
  // deterministic wobble based on value
  return n + (((n * 17 + 5) % 7) - 3.5) * (amp / 3.5);
}

interface SVGProps {
  className?: string;
}

// ─────────────────────────────────────────────────────────────
// 1. HeroIllustration — family of 4 holding hands, floating
// ─────────────────────────────────────────────────────────────
export function HeroIllustration({ className = '' }: SVGProps) {
  return (
    <motion.svg
      className={className}
      width="340"
      height="280"
      viewBox="0 0 340 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Illustration of a family holding hands"
      role="img"
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Background circle wash */}
      <circle cx="170" cy="150" r="128" fill="hsl(205,100%,93%)" opacity="0.55" />
      <circle cx="170" cy="150" r="100" fill="hsl(205,100%,96%)" opacity="0.40" />

      {/* Scattered dots (pencil texture feel) */}
      {[40, 80, 260, 300, 60, 280, 130, 210].map((cx, i) => (
        <circle key={i} cx={cx} cy={[80, 220, 70, 230, 170, 180, 50, 50][i]} r="2.5" fill="hsl(240,55%,75%)" opacity="0.35" />
      ))}

      {/* Ground line */}
      <path d="M60 230 Q170 226 280 230" stroke="hsl(205,80%,78%)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 4" opacity="0.6" />

      {/* ── Adult 1 (left) ── */}
      {/* head */}
      <circle cx={w(95)} cy={w(115)} r="18" fill="hsl(18,100%,90%)" stroke="hsl(18,70%,72%)" strokeWidth="2.2" />
      {/* eyes */}
      <circle cx={w(89)} cy={w(112)} r="2.2" fill="hsl(18,50%,45%)" />
      <circle cx={w(101)} cy={w(112)} r="2.2" fill="hsl(18,50%,45%)" />
      {/* smile */}
      <path d={`M ${w(88)} ${w(120)} Q ${w(95)} ${w(126)} ${w(102)} ${w(120)}`} stroke="hsl(18,60%,52%)" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* body */}
      <line x1={w(95)} y1={w(133)} x2={w(95)} y2={w(195)} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" />
      {/* arms — right arm reaches to child */}
      <path d={`M ${w(95)} ${w(155)} Q ${w(120)} ${w(148)} ${w(138)} ${w(158)}`} stroke="hsl(205,69%,52%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* arm left */}
      <path d={`M ${w(95)} ${w(155)} Q ${w(72)} ${w(148)} ${w(60)} ${w(162)}`} stroke="hsl(205,69%,52%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* legs */}
      <path d={`M ${w(95)} ${w(195)} Q ${w(85)} ${w(215)} ${w(78)} ${w(230)}`} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(95)} ${w(195)} Q ${w(105)} ${w(215)} ${w(112)} ${w(230)}`} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* shoes */}
      <ellipse cx={w(78)} cy={w(233)} rx="8" ry="4" fill="hsl(205,69%,52%)" />
      <ellipse cx={w(112)} cy={w(233)} rx="8" ry="4" fill="hsl(205,69%,52%)" />
      {/* hair */}
      <path d={`M ${w(78)} ${w(104)} Q ${w(95)} ${w(92)} ${w(112)} ${w(104)}`} stroke="hsl(18,60%,48%)" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* ── Child 1 (left-center) ── */}
      <circle cx={w(145)} cy={w(135)} r="14" fill="hsl(240,67%,92%)" stroke="hsl(240,55%,72%)" strokeWidth="2.2" />
      <circle cx={w(140)} cy={w(132)} r="1.8" fill="hsl(240,45%,45%)" />
      <circle cx={w(150)} cy={w(132)} r="1.8" fill="hsl(240,45%,45%)" />
      <path d={`M ${w(140)} ${w(139)} Q ${w(145)} ${w(144)} ${w(150)} ${w(139)}`} stroke="hsl(240,50%,52%)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <line x1={w(145)} y1={w(149)} x2={w(145)} y2={w(200)} stroke="hsl(240,55%,65%)" strokeWidth="3" strokeLinecap="round" />
      {/* child arm (holding adult) */}
      <path d={`M ${w(145)} ${w(168)} Q ${w(128)} ${w(162)} ${w(115)} ${w(168)}`} stroke="hsl(240,55%,65%)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* child arm (holding child 2) */}
      <path d={`M ${w(145)} ${w(168)} Q ${w(165)} ${w(162)} ${w(178)} ${w(168)}`} stroke="hsl(240,55%,65%)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(145)} ${w(200)} Q ${w(138)} ${w(215)} ${w(133)} ${w(230)}`} stroke="hsl(240,55%,65%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d={`M ${w(145)} ${w(200)} Q ${w(152)} ${w(215)} ${w(158)} ${w(230)}`} stroke="hsl(240,55%,65%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx={w(133)} cy={w(233)} rx="7" ry="3.5" fill="hsl(240,55%,65%)" />
      <ellipse cx={w(158)} cy={w(233)} rx="7" ry="3.5" fill="hsl(240,55%,65%)" />
      {/* pigtails */}
      <circle cx={w(133)} cy={w(128)} r="5" fill="hsl(240,55%,65%)" opacity="0.6" />
      <circle cx={w(157)} cy={w(128)} r="5" fill="hsl(240,55%,65%)" opacity="0.6" />

      {/* ── Child 2 (right-center) ── */}
      <circle cx={w(195)} cy={w(138)} r="13" fill="hsl(152,68%,90%)" stroke="hsl(152,55%,68%)" strokeWidth="2.2" />
      <circle cx={w(190)} cy={w(135)} r="1.8" fill="hsl(152,45%,38%)" />
      <circle cx={w(200)} cy={w(135)} r="1.8" fill="hsl(152,45%,38%)" />
      <path d={`M ${w(190)} ${w(142)} Q ${w(195)} ${w(147)} ${w(200)} ${w(142)}`} stroke="hsl(152,50%,45%)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <line x1={w(195)} y1={w(151)} x2={w(195)} y2={w(200)} stroke="hsl(152,45%,55%)" strokeWidth="3" strokeLinecap="round" />
      <path d={`M ${w(195)} ${w(168)} Q ${w(178)} ${w(162)} ${w(165)} ${w(168)}`} stroke="hsl(152,45%,55%)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(195)} ${w(168)} Q ${w(212)} ${w(162)} ${w(225)} ${w(168)}`} stroke="hsl(152,45%,55%)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(195)} ${w(200)} Q ${w(188)} ${w(215)} ${w(182)} ${w(230)}`} stroke="hsl(152,45%,55%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d={`M ${w(195)} ${w(200)} Q ${w(202)} ${w(215)} ${w(208)} ${w(230)}`} stroke="hsl(152,45%,55%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx={w(182)} cy={w(233)} rx="7" ry="3.5" fill="hsl(152,45%,55%)" />
      <ellipse cx={w(208)} cy={w(233)} rx="7" ry="3.5" fill="hsl(152,45%,55%)" />

      {/* ── Adult 2 (right) ── */}
      <circle cx={w(248)} cy={w(118)} r="18" fill="hsl(45,100%,88%)" stroke="hsl(45,80%,68%)" strokeWidth="2.2" />
      <circle cx={w(242)} cy={w(115)} r="2.2" fill="hsl(38,55%,40%)" />
      <circle cx={w(254)} cy={w(115)} r="2.2" fill="hsl(38,55%,40%)" />
      <path d={`M ${w(241)} ${w(123)} Q ${w(248)} ${w(129)} ${w(255)} ${w(123)}`} stroke="hsl(38,65%,48%)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1={w(248)} y1={w(136)} x2={w(248)} y2={w(196)} stroke="hsl(18,80%,60%)" strokeWidth="3.5" strokeLinecap="round" />
      <path d={`M ${w(248)} ${w(156)} Q ${w(225)} ${w(148)} ${w(212)} ${w(158)}`} stroke="hsl(18,80%,60%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d={`M ${w(248)} ${w(156)} Q ${w(268)} ${w(148)} ${w(280)} ${w(162)}`} stroke="hsl(18,80%,60%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d={`M ${w(248)} ${w(196)} Q ${w(238)} ${w(215)} ${w(230)} ${w(230)}`} stroke="hsl(18,80%,60%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(248)} ${w(196)} Q ${w(258)} ${w(215)} ${w(265)} ${w(230)}`} stroke="hsl(18,80%,60%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <ellipse cx={w(230)} cy={w(233)} rx="8" ry="4" fill="hsl(18,80%,60%)" />
      <ellipse cx={w(265)} cy={w(233)} rx="8" ry="4" fill="hsl(18,80%,60%)" />
      {/* hair bun */}
      <circle cx={w(248)} cy={w(100)} r="9" fill="hsl(38,60%,45%)" opacity="0.6" />
      <circle cx={w(248)} cy={w(94)} r="5" fill="hsl(38,60%,45%)" opacity="0.5" />

      {/* Hearts floating above */}
      <motion.g animate={{ y: [-4, -12, -4], opacity: [0.7, 1, 0.7] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M170 68 C170 68 163 60 170 65 C170 60 177 68 170 68Z" fill="hsl(205,69%,52%)" transform="scale(1.8) translate(-75, -28)" opacity="0.55" />
      </motion.g>
      <motion.g animate={{ y: [-2, -8, -2], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>
        <path d="M220 58 C220 58 215 52 220 56 C220 52 225 58 220 58Z" fill="hsl(240,55%,65%)" transform="scale(1.5) translate(-100, -22)" opacity="0.5" />
      </motion.g>

      {/* Stars */}
      <motion.g animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}>
        <text x="52" y="86" fontSize="14" fill="hsl(45,95%,55%)" textAnchor="middle">✦</text>
      </motion.g>
      <motion.g animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.9, 1.1, 0.9] }} transition={{ duration: 3, repeat: Infinity, delay: 1.2 }}>
        <text x="290" y="80" fontSize="12" fill="hsl(152,55%,55%)" textAnchor="middle">✦</text>
      </motion.g>
    </motion.svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. HomeIllustration — house + children outside
// ─────────────────────────────────────────────────────────────
export function HomeIllustration({ className = '' }: SVGProps) {
  return (
    <svg
      className={className}
      width="260"
      height="220"
      viewBox="0 0 260 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Illustration of a children's home"
      role="img"
    >
      {/* Sky */}
      <circle cx="130" cy="110" r="105" fill="hsl(205,100%,96%)" opacity="0.5" />

      {/* Ground */}
      <path d="M20 190 Q130 185 240 190" stroke="hsl(152,55%,68%)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M20 192 Q130 188 240 192" stroke="hsl(152,45%,75%)" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />

      {/* House body */}
      <rect x="68" y="110" width="124" height="82" rx="4" fill="hsl(205,100%,94%)" stroke="hsl(205,80%,74%)" strokeWidth="2.5" />

      {/* Roof */}
      <path d={`M ${w(56)} ${w(114)} L ${w(130)} ${w(62)} L ${w(204)} ${w(114)}`} fill="hsl(205,69%,52%)" stroke="hsl(205,72%,43%)" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Roof highlight */}
      <path d={`M ${w(80)} ${w(100)} L ${w(130)} ${w(66)} L ${w(180)} ${w(100)}`} stroke="hsl(205,100%,85%)" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />

      {/* Door */}
      <rect x="110" y="148" width="40" height="44" rx="20" fill="hsl(18,100%,90%)" stroke="hsl(18,70%,72%)" strokeWidth="2" />
      <circle cx="144" cy="170" r="3" fill="hsl(18,70%,60%)" />

      {/* Windows */}
      <rect x="76" y="126" width="32" height="28" rx="6" fill="hsl(205,100%,88%)" stroke="hsl(205,80%,74%)" strokeWidth="2" />
      <line x1="92" y1="126" x2="92" y2="154" stroke="hsl(205,80%,74%)" strokeWidth="1.5" />
      <line x1="76" y1="140" x2="108" y2="140" stroke="hsl(205,80%,74%)" strokeWidth="1.5" />

      <rect x="152" y="126" width="32" height="28" rx="6" fill="hsl(205,100%,88%)" stroke="hsl(205,80%,74%)" strokeWidth="2" />
      <line x1="168" y1="126" x2="168" y2="154" stroke="hsl(205,80%,74%)" strokeWidth="1.5" />
      <line x1="152" y1="140" x2="184" y2="140" stroke="hsl(205,80%,74%)" strokeWidth="1.5" />

      {/* Chimney */}
      <rect x="152" y="68" width="16" height="28" rx="3" fill="hsl(18,80%,72%)" stroke="hsl(18,60%,58%)" strokeWidth="2" />
      <path d="M149 67 Q160 58 170 67" stroke="hsl(210,12%,65%)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeDasharray="4 3" opacity="0.7" />

      {/* Child 1 (left of house) */}
      <circle cx={w(42)} cy={w(162)} r="12" fill="hsl(240,67%,92%)" stroke="hsl(240,55%,72%)" strokeWidth="2" />
      <circle cx={w(38)} cy={w(160)} r="1.6" fill="hsl(240,45%,48%)" />
      <circle cx={w(46)} cy={w(160)} r="1.6" fill="hsl(240,45%,48%)" />
      <path d={`M ${w(38)} ${w(166)} Q ${w(42)} ${w(170)} ${w(46)} ${w(166)}`} stroke="hsl(240,50%,52%)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <line x1={w(42)} y1={w(174)} x2={w(42)} y2={w(195)} stroke="hsl(240,55%,65%)" strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M ${w(42)} ${w(182)} L ${w(30)} ${w(190)}`} stroke="hsl(240,55%,65%)" strokeWidth="2.5" strokeLinecap="round" />
      <path d={`M ${w(42)} ${w(182)} L ${w(54)} ${w(188)}`} stroke="hsl(240,55%,65%)" strokeWidth="2.5" strokeLinecap="round" />
      <path d={`M ${w(42)} ${w(195)} L ${w(35)} ${w(208)}`} stroke="hsl(240,55%,65%)" strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M ${w(42)} ${w(195)} L ${w(49)} ${w(208)}`} stroke="hsl(240,55%,65%)" strokeWidth="2.8" strokeLinecap="round" />

      {/* Child 2 (right of house, waving) */}
      <circle cx={w(220)} cy={w(158)} r="12" fill="hsl(152,68%,90%)" stroke="hsl(152,55%,68%)" strokeWidth="2" />
      <circle cx={w(216)} cy={w(156)} r="1.6" fill="hsl(152,45%,38%)" />
      <circle cx={w(224)} cy={w(156)} r="1.6" fill="hsl(152,45%,38%)" />
      <path d={`M ${w(216)} ${w(162)} Q ${w(220)} ${w(166)} ${w(224)} ${w(162)}`} stroke="hsl(152,50%,45%)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <line x1={w(220)} y1={w(170)} x2={w(220)} y2={w(195)} stroke="hsl(152,45%,55%)" strokeWidth="2.8" strokeLinecap="round" />
      {/* waving arm */}
      <path d={`M ${w(220)} ${w(180)} Q ${w(238)} ${w(165)} ${w(246)} ${w(155)}`} stroke="hsl(152,45%,55%)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(220)} ${w(180)} L ${w(208)} ${w(190)}`} stroke="hsl(152,45%,55%)" strokeWidth="2.5" strokeLinecap="round" />
      <path d={`M ${w(220)} ${w(195)} L ${w(213)} ${w(208)}`} stroke="hsl(152,45%,55%)" strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M ${w(220)} ${w(195)} L ${w(227)} ${w(208)}`} stroke="hsl(152,45%,55%)" strokeWidth="2.8" strokeLinecap="round" />

      {/* Flowers */}
      {[90, 115, 140, 165, 190].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="195" x2={x} y2="210" stroke="hsl(152,55%,55%)" strokeWidth="1.5" />
          <circle cx={x} cy="193" r="4" fill={['hsl(45,95%,72%)', 'hsl(205,80%,72%)', 'hsl(18,90%,72%)', 'hsl(240,65%,78%)', 'hsl(152,65%,68%)'][i]} />
        </g>
      ))}

      {/* Sun */}
      <circle cx="220" cy="52" r="16" fill="hsl(45,100%,85%)" stroke="hsl(45,90%,68%)" strokeWidth="2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={220 + Math.cos(rad) * 20}
            y1={52 + Math.sin(rad) * 20}
            x2={220 + Math.cos(rad) * 26}
            y2={52 + Math.sin(rad) * 26}
            stroke="hsl(45,90%,65%)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. GivingIllustration — two figures, one passes a heart
// ─────────────────────────────────────────────────────────────
export function GivingIllustration({ className = '' }: SVGProps) {
  return (
    <motion.svg
      className={className}
      width="240"
      height="200"
      viewBox="0 0 240 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Illustration of giving — a person passes a heart to another"
      role="img"
    >
      <circle cx="120" cy="100" r="90" fill="hsl(152,68%,94%)" opacity="0.45" />

      {/* Giver (left) */}
      <circle cx={w(65)} cy={w(72)} r="17" fill="hsl(205,100%,90%)" stroke="hsl(205,80%,74%)" strokeWidth="2.2" />
      <circle cx={w(60)} cy={w(70)} r="2" fill="hsl(205,60%,40%)" />
      <circle cx={w(70)} cy={w(70)} r="2" fill="hsl(205,60%,40%)" />
      <path d={`M ${w(59)} ${w(77)} Q ${w(65)} ${w(82)} ${w(71)} ${w(77)}`} stroke="hsl(205,65%,48%)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1={w(65)} y1={w(89)} x2={w(65)} y2={w(148)} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" />
      {/* arm stretched out holding heart */}
      <path d={`M ${w(65)} ${w(110)} Q ${w(95)} ${w(100)} ${w(118)} ${w(105)}`} stroke="hsl(205,69%,52%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d={`M ${w(65)} ${w(110)} L ${w(42)} ${w(126)}`} stroke="hsl(205,69%,52%)" strokeWidth="3" strokeLinecap="round" />
      <path d={`M ${w(65)} ${w(148)} Q ${w(55)} ${w(168)} ${w(48)} ${w(182)}`} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(65)} ${w(148)} Q ${w(75)} ${w(168)} ${w(82)} ${w(182)}`} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* BIG heart being passed */}
      <motion.g
        animate={{ scale: [1, 1.1, 1], y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M120 90 C120 90 104 78 120 88 C120 78 136 90 120 90Z"
          fill="hsl(205,69%,52%)"
          transform="scale(2.2) translate(-54, -36)"
          opacity="0.9"
        />
        {/* heart glow */}
        <circle cx="120" cy="106" r="22" fill="hsl(205,100%,88%)" opacity="0.35" />
        <text x="120" y="115" textAnchor="middle" fontSize="30" fill="hsl(205,69%,52%)">♥</text>
      </motion.g>

      {/* Motion sparkles */}
      {[90, 140, 120].map((x, i) => (
        <motion.text
          key={i}
          x={x + [15, -15, 20][i]}
          y={[92, 88, 120][i]}
          textAnchor="middle"
          fontSize="10"
          fill={['hsl(240,55%,70%)', 'hsl(45,95%,60%)', 'hsl(152,55%,60%)'][i]}
          animate={{ opacity: [0, 1, 0], y: [0, -8, -16] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
        >
          ✦
        </motion.text>
      ))}

      {/* Receiver (right) */}
      <circle cx={w(178)} cy={w(72)} r="17" fill="hsl(240,67%,92%)" stroke="hsl(240,55%,72%)" strokeWidth="2.2" />
      <circle cx={w(173)} cy={w(70)} r="2" fill="hsl(240,45%,45%)" />
      <circle cx={w(183)} cy={w(70)} r="2" fill="hsl(240,45%,45%)" />
      <path d={`M ${w(172)} ${w(77)} Q ${w(178)} ${w(83)} ${w(184)} ${w(77)}`} stroke="hsl(240,55%,52%)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1={w(178)} y1={w(89)} x2={w(178)} y2={w(148)} stroke="hsl(240,55%,65%)" strokeWidth="3.5" strokeLinecap="round" />
      {/* arms out receiving */}
      <path d={`M ${w(178)} ${w(110)} Q ${w(152)} ${w(100)} ${w(132)} ${w(108)}`} stroke="hsl(240,55%,65%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d={`M ${w(178)} ${w(110)} L ${w(198)} ${w(126)}`} stroke="hsl(240,55%,65%)" strokeWidth="3" strokeLinecap="round" />
      <path d={`M ${w(178)} ${w(148)} Q ${w(168)} ${w(168)} ${w(161)} ${w(182)}`} stroke="hsl(240,55%,65%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(178)} ${w(148)} Q ${w(188)} ${w(168)} ${w(195)} ${w(182)}`} stroke="hsl(240,55%,65%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* pigtails */}
      <circle cx={w(163)} cy={w(64)} r="7" fill="hsl(240,55%,70%)" opacity="0.5" />
      <circle cx={w(193)} cy={w(64)} r="7" fill="hsl(240,55%,70%)" opacity="0.5" />
    </motion.svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. VerifiedIllustration — stick figure + checkmark badge
// ─────────────────────────────────────────────────────────────
export function VerifiedIllustration({ className = '' }: SVGProps) {
  return (
    <svg
      className={className}
      width="160"
      height="180"
      viewBox="0 0 160 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Illustration of a verified person holding a checkmark badge"
      role="img"
    >
      <circle cx="80" cy="90" r="72" fill="hsl(152,68%,94%)" opacity="0.5" />

      {/* Figure */}
      <circle cx={w(80)} cy={w(55)} r="18" fill="hsl(205,100%,90%)" stroke="hsl(205,80%,74%)" strokeWidth="2.2" />
      <circle cx={w(75)} cy={w(53)} r="2.2" fill="hsl(205,60%,40%)" />
      <circle cx={w(85)} cy={w(53)} r="2.2" fill="hsl(205,60%,40%)" />
      <path d={`M ${w(74)} ${w(61)} Q ${w(80)} ${w(67)} ${w(86)} ${w(61)}`} stroke="hsl(205,65%,48%)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1={w(80)} y1={w(73)} x2={w(80)} y2={w(130)} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" />
      {/* arm holding badge up */}
      <path d={`M ${w(80)} ${w(95)} Q ${w(106)} ${w(82)} ${w(115)} ${w(72)}`} stroke="hsl(205,69%,52%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* arm down */}
      <path d={`M ${w(80)} ${w(95)} L ${w(58)} ${w(112)}`} stroke="hsl(205,69%,52%)" strokeWidth="3" strokeLinecap="round" />
      <path d={`M ${w(80)} ${w(130)} Q ${w(68)} ${w(152)} ${w(62)} ${w(168)}`} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(80)} ${w(130)} Q ${w(92)} ${w(152)} ${w(98)} ${w(168)}`} stroke="hsl(205,69%,52%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Badge */}
      <circle cx="116" cy="68" r="22" fill="hsl(152,68%,88%)" stroke="hsl(152,55%,64%)" strokeWidth="2.5" />
      <circle cx="116" cy="68" r="17" fill="white" opacity="0.8" />
      {/* Checkmark */}
      <path d="M107 68 L113 75 L126 60" stroke="hsl(152,48%,42%)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Sparkles */}
      <text x="40" y="48" fontSize="12" fill="hsl(45,95%,58%)" textAnchor="middle" opacity="0.7">✦</text>
      <text x="136" y="42" fontSize="10" fill="hsl(240,55%,70%)" textAnchor="middle" opacity="0.7">✦</text>
      <text x="138" y="98" fontSize="8" fill="hsl(152,55%,58%)" textAnchor="middle" opacity="0.7">✦</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. EmptyStateIllustration — figure + magnifying glass
// ─────────────────────────────────────────────────────────────
export function EmptyStateIllustration({ className = '' }: SVGProps) {
  return (
    <svg
      className={className}
      width="200"
      height="200"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Empty state illustration — searching"
      role="img"
    >
      <circle cx="100" cy="100" r="88" fill="hsl(205,100%,96%)" opacity="0.55" />

      {/* Figure */}
      <circle cx={w(90)} cy={w(65)} r="17" fill="hsl(18,100%,90%)" stroke="hsl(18,70%,72%)" strokeWidth="2.2" />
      <circle cx={w(85)} cy={w(63)} r="2" fill="hsl(18,55%,42%)" />
      <circle cx={w(95)} cy={w(63)} r="2" fill="hsl(18,55%,42%)" />
      <path d={`M ${w(84)} ${w(70)} Q ${w(90)} ${w(75)} ${w(96)} ${w(70)}`} stroke="hsl(18,65%,50%)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1={w(90)} y1={w(82)} x2={w(90)} y2={w(140)} stroke="hsl(18,80%,60%)" strokeWidth="3.5" strokeLinecap="round" />
      {/* arm holding mag glass */}
      <path d={`M ${w(90)} ${w(102)} Q ${w(118)} ${w(90)} ${w(128)} ${w(80)}`} stroke="hsl(18,80%,60%)" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* other arm */}
      <path d={`M ${w(90)} ${w(102)} L ${w(68)} ${w(118)}`} stroke="hsl(18,80%,60%)" strokeWidth="3" strokeLinecap="round" />
      <path d={`M ${w(90)} ${w(140)} Q ${w(78)} ${w(160)} ${w(72)} ${w(176)}`} stroke="hsl(18,80%,60%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(90)} ${w(140)} Q ${w(102)} ${w(160)} ${w(108)} ${w(176)}`} stroke="hsl(18,80%,60%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Magnifying glass */}
      <circle cx="134" cy="74" r="20" fill="hsl(205,100%,92%)" stroke="hsl(205,80%,68%)" strokeWidth="3" />
      <circle cx="134" cy="74" r="14" fill="white" opacity="0.7" />
      {/* handle */}
      <line x1="148" y1="87" x2="162" y2="102" stroke="hsl(205,69%,52%)" strokeWidth="4" strokeLinecap="round" />
      {/* glass reflection */}
      <path d="M126 66 Q128 62 133 62" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

      {/* Question marks floating */}
      <text x="52" y="78" fontSize="16" fill="hsl(240,55%,72%)" opacity="0.5" textAnchor="middle">?</text>
      <text x="162" y="52" fontSize="12" fill="hsl(45,90%,62%)" opacity="0.5" textAnchor="middle">?</text>
      <text x="44" y="130" fontSize="10" fill="hsl(152,55%,60%)" opacity="0.5" textAnchor="middle">?</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. WelcomeIllustration — stick figure waving
// ─────────────────────────────────────────────────────────────
export function WelcomeIllustration({ className = '' }: SVGProps) {
  return (
    <motion.svg
      className={className}
      width="180"
      height="200"
      viewBox="0 0 180 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Illustration of a person waving in welcome"
      role="img"
    >
      <circle cx="90" cy="100" r="82" fill="hsl(240,67%,95%)" opacity="0.5" />

      {/* Figure */}
      <circle cx={w(90)} cy={w(62)} r="20" fill="hsl(240,67%,92%)" stroke="hsl(240,55%,72%)" strokeWidth="2.2" />
      {/* big smile */}
      <circle cx={w(84)} cy={w(59)} r="2.5" fill="hsl(240,45%,45%)" />
      <circle cx={w(96)} cy={w(59)} r="2.5" fill="hsl(240,45%,45%)" />
      <path d={`M ${w(82)} ${w(67)} Q ${w(90)} ${w(75)} ${w(98)} ${w(67)}`} stroke="hsl(240,55%,52%)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* blush */}
      <ellipse cx={w(80)} cy={w(65)} rx="5" ry="3" fill="hsl(18,90%,80%)" opacity="0.45" />
      <ellipse cx={w(100)} cy={w(65)} rx="5" ry="3" fill="hsl(18,90%,80%)" opacity="0.45" />
      <line x1={w(90)} y1={w(82)} x2={w(90)} y2={w(148)} stroke="hsl(240,55%,65%)" strokeWidth="3.5" strokeLinecap="round" />
      {/* waving arm (animated) */}
      <motion.path
        d={`M ${w(90)} ${w(108)} Q ${w(120)} ${w(88)} ${w(136)} ${w(72)}`}
        stroke="hsl(240,55%,65%)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        animate={{ d: [
          `M ${w(90)} ${w(108)} Q ${w(120)} ${w(88)} ${w(136)} ${w(72)}`,
          `M ${w(90)} ${w(108)} Q ${w(124)} ${w(80)} ${w(142)} ${w(60)}`,
          `M ${w(90)} ${w(108)} Q ${w(120)} ${w(88)} ${w(136)} ${w(72)}`,
        ] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* other arm */}
      <path d={`M ${w(90)} ${w(108)} L ${w(64)} ${w(128)}`} stroke="hsl(240,55%,65%)" strokeWidth="3" strokeLinecap="round" />
      <path d={`M ${w(90)} ${w(148)} Q ${w(78)} ${w(168)} ${w(70)} ${w(185)}`} stroke="hsl(240,55%,65%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={`M ${w(90)} ${w(148)} Q ${w(102)} ${w(168)} ${w(110)} ${w(185)}`} stroke="hsl(240,55%,65%)" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Hair */}
      <path d={`M ${w(71)} ${w(52)} Q ${w(90)} ${w(38)} ${w(109)} ${w(52)}`} stroke="hsl(240,55%,62%)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d={`M ${w(71)} ${w(52)} Q ${w(68)} ${w(58)} ${w(71)} ${w(64)}`} stroke="hsl(240,55%,62%)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d={`M ${w(109)} ${w(52)} Q ${w(112)} ${w(58)} ${w(109)} ${w(64)}`} stroke="hsl(240,55%,62%)" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Confetti */}
      {[
        { x: 32, y: 60, color: 'hsl(45,95%,62%)', r: 4 },
        { x: 148, y: 72, color: 'hsl(205,80%,68%)', r: 3 },
        { x: 28, y: 130, color: 'hsl(152,65%,60%)', r: 3 },
        { x: 152, y: 140, color: 'hsl(18,90%,68%)', r: 4 },
        { x: 50, y: 48, color: 'hsl(240,65%,72%)', r: 3 },
      ].map((dot, i) => (
        <motion.circle
          key={i}
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill={dot.color}
          animate={{ opacity: [0.4, 1, 0.4], y: [0, -5, 0] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
          opacity="0.65"
        />
      ))}

      {/* Stars */}
      <text x="42" y="90" fontSize="14" fill="hsl(45,95%,58%)" textAnchor="middle" opacity="0.6">✦</text>
      <text x="145" y="55" fontSize="12" fill="hsl(205,69%,60%)" textAnchor="middle" opacity="0.6">✦</text>
    </motion.svg>
  );
}
