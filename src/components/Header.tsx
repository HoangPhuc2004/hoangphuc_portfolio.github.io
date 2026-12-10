import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/portfolioData';

interface HeaderProps {
  activeSection: SectionId;
  isScrolled: boolean;
  onNavigate: (sectionId: SectionId) => void;
  onScrollTop: () => void;
}

export default function Header({
  activeSection,
  isScrolled,
  onNavigate,
  onScrollTop,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const handleMobileLinkClick = (sectionId: SectionId) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    onScrollTop();
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled || mobileOpen
            ? 'bg-[#fdfbf7]/92 backdrop-blur-md shadow-sm border-b border-stone-200/80'
            : 'bg-[#fdfbf7]/80 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Brand / Logo */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="group inline-flex items-center gap-2.5 text-left rounded-lg py-1 pr-2 text-stone-900 hover:text-brand transition-colors cursor-pointer"
            aria-label="Về đầu trang"
          >
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-brand ring-4 ring-warm/30 transition-transform duration-300 group-hover:scale-125"
            />
            <span className="font-bold text-base sm:text-lg tracking-tight">
              {PROFILE.brandName}
            </span>
          </button>

          {/* Desktop Navigation (>= 768px) */}
          <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-brand bg-brand-soft'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/80'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-3.5 right-3.5 bottom-1 h-0.5 rounded-full bg-brand transition-transform duration-200 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button (< 768px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-stone-700 hover:text-brand hover:bg-stone-100 transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation Panel */}
        <div
          id="mobile-nav-menu"
          className={`md:hidden overflow-hidden transition-all duration-250 ease-out border-t border-stone-200/80 bg-[#fdfbf7] ${
            mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-t-0 pointer-events-none'
          }`}
        >
          <nav aria-label="Điều hướng di động" className="px-5 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => handleMobileLinkClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-brand-soft text-brand font-semibold'
                      : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span aria-hidden="true" className="w-2 h-2 rounded-full bg-brand" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Backdrop Overlay (tapping outside closes menu) */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-stone-950/25 backdrop-blur-[2px] md:hidden"
        />
      )}
    </>
  );
}
