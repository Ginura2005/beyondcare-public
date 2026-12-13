import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RegisterHomeForm from '@/components/forms/RegisterHomeForm';

export default function RegisterHomePage() {
  return (
    <main className="min-h-screen bg-background paper-grain">
      <Navbar />
      
      <section className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24">
        <div className="text-center mb-16 relative">
          <div className="inline-block relative">
            <span className="font-headline-md text-secondary" style={{ fontSize: '20px', fontFamily: "'Caveat', cursive" }}>
              For Care Institutions
            </span>
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-secondary opacity-50 blur-sm rounded-full"></div>
          </div>
          
          <h1 className="font-display-lg text-primary text-4xl md:text-5xl mt-4 mb-6 neon-glow-text">
            Register Your Home
          </h1>
          
          <p className="font-body-lg text-on-surface-variant text-lg max-w-2xl mx-auto">
            Join BeyondCare to connect with verified supporters and fund family strengthening initiatives.
          </p>
        </div>
        
        <RegisterHomeForm />
      </section>

      <Footer />
    </main>
  );
}
