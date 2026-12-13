import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function HomesLoading() {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col paper-grain selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      
      <main className="flex-grow max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-12 animate-pulse">
        {/* Header Section */}
        <section className="mb-12 text-center flex flex-col items-center">
          <div className="h-12 w-64 bg-surface-container-high rounded skeleton mb-4" />
          <div className="h-6 w-96 max-w-full bg-surface-container-high rounded skeleton" />
        </section>

        {/* Search & Filters */}
        <section className="mb-16 max-w-4xl mx-auto">
          <div className="bg-surface-container-low p-6 pt-10 shadow-lg hand-drawn-border h-32 skeleton" />
        </section>

        {/* Homes Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-surface-container-low border border-outline-variant rounded-xl h-[400px] skeleton p-6 flex flex-col">
              <div className="h-8 w-3/4 bg-surface-container-high rounded mb-4" />
              <div className="h-4 w-full bg-surface-container-high rounded mb-2" />
              <div className="h-4 w-5/6 bg-surface-container-high rounded mb-8" />
              
              <div className="mt-auto grid grid-cols-2 gap-4">
                <div className="h-16 bg-surface-container-high rounded" />
                <div className="h-16 bg-surface-container-high rounded" />
              </div>
            </div>
          ))}
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
