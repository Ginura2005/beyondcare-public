import { getAvatarColors } from '@/lib/utils';

interface ChildAvatarProps {
  seed: number;
  size?: number;
}

// Seeded pseudo-random helper — deterministic per seed
function seededRand(seed: number, index: number): number {
  const x = Math.sin(seed * 9301 + index * 49297 + 233) * 10000;
  return x - Math.floor(x);
}

// Accessory variants driven by seed
type AccessoryType = 'none' | 'hat' | 'bow' | 'star' | 'cap' | 'flower';

function getAccessory(seed: number): AccessoryType {
  const types: AccessoryType[] = ['none', 'hat', 'bow', 'star', 'cap', 'flower'];
  return types[seed % types.length];
}

// Hair color variants
function getHairColor(seed: number): string {
  const colors = [
    '#4A3728', // dark brown
    '#2C1A0E', // near-black
    '#7B5230', // medium brown
    '#C9956A', // warm chestnut
    '#1A1A2E', // very dark
    '#5C3D2E', // walnut
  ];
  return colors[seed % colors.length];
}

// Slight wobble on limb angles per seed
function getLimbAngle(seed: number, limb: number): number {
  return -8 + seededRand(seed, limb) * 16; // ±8 degrees
}

export default function ChildAvatar({ seed, size = 80 }: ChildAvatarProps) {
  const colors = getAvatarColors(seed);
  const accessory = getAccessory(seed);
  const hairColor = getHairColor(seed);

  const s = size; // alias for brevity
  const cx = s / 2; // center x
  const headR = s * 0.155; // head radius
  const headCY = s * 0.285; // head center y

  const bodyTop = headCY + headR + s * 0.02;
  const bodyBot = s * 0.66;
  const bodyMid = (bodyTop + bodyBot) / 2;

  const leftArmAngle = getLimbAngle(seed, 1);
  const rightArmAngle = getLimbAngle(seed, 2);
  const leftLegAngle = -10 + seededRand(seed, 3) * 20;
  const rightLegAngle = -10 + seededRand(seed, 4) * 20;

  const armLen = s * 0.22;
  const legLen = s * 0.28;

  // Compute arm endpoints
  const la = ((leftArmAngle - 150) * Math.PI) / 180;
  const lax = cx + Math.cos(la) * armLen;
  const lay = bodyMid + Math.sin(la) * armLen;
  const ra = ((rightArmAngle - 30) * Math.PI) / 180;
  const rax = cx + Math.cos(ra) * armLen;
  const ray = bodyMid + Math.sin(ra) * armLen;

  // Compute leg endpoints
  const ll = ((leftLegAngle + 110) * Math.PI) / 180;
  const llx = cx + Math.cos(ll) * legLen;
  const lly = bodyBot + Math.sin(ll) * legLen;
  const rl = ((rightLegAngle + 70) * Math.PI) / 180;
  const rlx = cx + Math.cos(rl) * legLen;
  const rly = bodyBot + Math.sin(rl) * legLen;

  const strokeW = Math.max(2, s * 0.038);
  const strokeCap = 'round' as const;

  // Accessory elements
  function renderAccessory() {
    const acc = accessory;
    if (acc === 'hat') {
      // Simple triangle party hat
      const hatPts = `${cx},${headCY - headR - s * 0.15} ${cx - headR * 0.9},${headCY - headR + 2} ${cx + headR * 0.9},${headCY - headR + 2}`;
      return (
        <polygon
          points={hatPts}
          fill={colors.body}
          stroke={colors.body}
          strokeWidth={1}
          opacity={0.9}
        />
      );
    }
    if (acc === 'bow') {
      // Bow on top-right of head
      const bx = cx + headR * 0.65;
      const by = headCY - headR * 0.75;
      return (
        <g>
          <ellipse cx={bx - 4} cy={by} rx={5} ry={3} fill="hsl(340,80%,78%)" opacity={0.95} transform={`rotate(-20,${bx - 4},${by})`} />
          <ellipse cx={bx + 4} cy={by} rx={5} ry={3} fill="hsl(340,80%,78%)" opacity={0.95} transform={`rotate(20,${bx + 4},${by})`} />
          <circle cx={bx} cy={by} r={2} fill="hsl(340,90%,65%)" />
        </g>
      );
    }
    if (acc === 'star') {
      // Small star above head
      const sx = cx + headR * 0.5;
      const sy = headCY - headR - s * 0.06;
      return (
        <text
          x={sx}
          y={sy}
          fontSize={s * 0.13}
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ userSelect: 'none' }}
        >
          ⭐
        </text>
      );
    }
    if (acc === 'cap') {
      // Baseball cap brim
      const capY = headCY - headR + 2;
      return (
        <g>
          <path
            d={`M ${cx - headR * 0.95} ${capY} Q ${cx} ${headCY - headR - s * 0.11} ${cx + headR * 0.95} ${capY}`}
            fill={colors.body}
            stroke={colors.body}
            strokeWidth={1}
          />
          <line
            x1={cx - headR * 1.2}
            y1={capY + 2}
            x2={cx + headR * 0.4}
            y2={capY + 2}
            stroke={colors.body}
            strokeWidth={strokeW * 0.7}
            strokeLinecap={strokeCap}
          />
        </g>
      );
    }
    if (acc === 'flower') {
      // Small flower on head
      const fx = cx - headR * 0.6;
      const fy = headCY - headR * 0.85;
      return (
        <text
          x={fx}
          y={fy}
          fontSize={s * 0.14}
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ userSelect: 'none' }}
        >
          🌸
        </text>
      );
    }
    // 'none'
    return null;
  }

  // Eyes
  const eyeY = headCY - headR * 0.1;
  const eyeOffX = headR * 0.38;
  const eyeR = headR * 0.11;

  // Smile
  const smileR = headR * 0.45;
  const smileY = headCY + headR * 0.3;

  // Hair tuft lines
  function renderHair() {
    const tuftCount = 3 + (seed % 3);
    const tufts = [];
    for (let i = 0; i < tuftCount; i++) {
      const angle = (((i / tuftCount) * 120 - 60) * Math.PI) / 180;
      const x1 = cx + Math.cos(angle) * (headR * 0.75);
      const y1 = headCY - headR * 0.7 + Math.sin(angle) * (headR * 0.1);
      const x2 = x1 + Math.cos(angle) * (headR * 0.45);
      const y2 = y1 - headR * 0.4;
      tufts.push(
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={hairColor}
          strokeWidth={strokeW * 0.6}
          strokeLinecap={strokeCap}
        />
      );
    }
    return <>{tufts}</>;
  }

  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle */}
      <circle
        cx={cx}
        cy={cx}
        r={cx - 1}
        fill={colors.bg}
        stroke={colors.body}
        strokeWidth={1.5}
        strokeDasharray="3 2"
      />

      {/* Body torso */}
      <line
        x1={cx}
        y1={bodyTop}
        x2={cx}
        y2={bodyBot}
        stroke={colors.body}
        strokeWidth={strokeW}
        strokeLinecap={strokeCap}
      />

      {/* Left arm */}
      <line
        x1={cx}
        y1={bodyMid}
        x2={lax}
        y2={lay}
        stroke={colors.body}
        strokeWidth={strokeW * 0.85}
        strokeLinecap={strokeCap}
      />

      {/* Right arm */}
      <line
        x1={cx}
        y1={bodyMid}
        x2={rax}
        y2={ray}
        stroke={colors.body}
        strokeWidth={strokeW * 0.85}
        strokeLinecap={strokeCap}
      />

      {/* Left leg */}
      <line
        x1={cx}
        y1={bodyBot}
        x2={llx}
        y2={lly}
        stroke={colors.body}
        strokeWidth={strokeW * 0.85}
        strokeLinecap={strokeCap}
      />

      {/* Right leg */}
      <line
        x1={cx}
        y1={bodyBot}
        x2={rlx}
        y2={rly}
        stroke={colors.body}
        strokeWidth={strokeW * 0.85}
        strokeLinecap={strokeCap}
      />

      {/* Head */}
      <circle
        cx={cx}
        cy={headCY}
        r={headR}
        fill={colors.head}
        stroke={colors.body}
        strokeWidth={strokeW * 0.75}
      />

      {/* Hair */}
      {renderHair()}

      {/* Left eye */}
      <circle cx={cx - eyeOffX} cy={eyeY} r={eyeR} fill={hairColor} />

      {/* Right eye */}
      <circle cx={cx + eyeOffX} cy={eyeY} r={eyeR} fill={hairColor} />

      {/* Smile */}
      <path
        d={`M ${cx - smileR * 0.7} ${smileY} Q ${cx} ${smileY + headR * 0.38} ${cx + smileR * 0.7} ${smileY}`}
        fill="none"
        stroke={hairColor}
        strokeWidth={strokeW * 0.6}
        strokeLinecap={strokeCap}
      />

      {/* Accessory */}
      {renderAccessory()}
    </svg>
  );
}
