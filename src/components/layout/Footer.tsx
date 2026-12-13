import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant/30 py-8">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body-md text-on-surface-variant text-sm" style={{ fontSize: '14px' }}>
          Handcrafted with love by BeyondCare. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link href="#" className="font-label-sm text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="font-label-sm text-on-surface-variant hover:text-primary transition-colors">Contact</Link>
          <Link href="#" className="font-label-sm text-on-surface-variant hover:text-primary transition-colors">Annual Reports</Link>
        </div>
      </div>
    </footer>
  );
}
