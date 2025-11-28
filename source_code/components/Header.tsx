import { useState } from 'react';

interface HeaderProps {
  isVisible: boolean;
}

const Header = ({ isVisible }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 bg-black/95 backdrop-blur-md ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
      style={{ padding: '1rem 0' }}
    >
      <div className="container flex items-center justify-between">
        <div className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--color-gold)' }}>
          Curated Mining
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <button 
            onClick={() => scrollToSection('procurement')} 
            className="text-white hover:text-gold transition-colors"
            style={{ '--hover-color': 'var(--color-gold)' } as React.CSSProperties}
          >
            Procurement
          </button>
          <button 
            onClick={() => scrollToSection('about')} 
            className="text-white hover:text-gold transition-colors"
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('insights')} 
            className="text-white hover:text-gold transition-colors"
          >
            Insights
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="text-white hover:text-gold transition-colors"
          >
            Contact
          </button>
        </nav>

        <button className="btn btn-primary hidden md:inline-block">
          Request Procurement Brief
        </button>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800">
          <nav className="container py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('procurement')} 
              className="block text-white hover:text-gold transition-colors"
            >
              Procurement
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="block text-white hover:text-gold transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('insights')} 
              className="block text-white hover:text-gold transition-colors"
            >
              Insights
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="block text-white hover:text-gold transition-colors"
            >
              Contact
            </button>
            <button className="btn btn-primary w-full mt-4">
              Request Procurement Brief
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;