export default function SectionHeader({
  handwritten,
  title,
  subtitle,
  centered = true,
}: {
  handwritten: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      <span className={`font-hand text-[24px] text-secondary mb-2 block transform ${centered ? '-rotate-2' : '-rotate-1'}`}>
        {handwritten}
      </span>
      <h2 className="font-headline-lg text-[36px] md:text-[44px] text-primary mb-4">
        {title}
      </h2>
      <div 
        className={`h-1.5 w-24 rounded-full mb-4 ${centered ? 'mx-auto' : ''} bg-secondary`}
        style={{ filter: 'url(#rough-edge)' }}
      />
      {subtitle && (
        <p className={`font-body-md text-[18px] text-on-surface-variant max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
