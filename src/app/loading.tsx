import Image from 'next/image';

export default function GlobalLoading() {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-md z-[200] flex flex-col items-center justify-center">
      <div className="relative">
        <div className="absolute inset-0 rounded-full animate-ping bg-primary opacity-20" style={{ animationDuration: '2s' }}></div>
        <div className="w-24 h-24 bg-surface-container rounded-full flex items-center justify-center relative z-10 hand-drawn-border shadow-[0_0_30px_rgba(57,255,186,0.3)]">
          <Image 
            src="/logo.png" 
            alt="BeyondCare Logo" 
            width={64} 
            height={64} 
            className="drop-shadow-md rounded-full animate-pulse"
          />
        </div>
      </div>
      <h2 className="font-headline-md text-on-surface mt-8 animate-pulse text-xl">Loading BeyondCare...</h2>
    </div>
  );
}
