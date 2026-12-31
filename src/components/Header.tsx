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
            ? 'bg-[#0d1430]/92 backdrop-blur-md border-b border-[#435591]'
            : 'bg-transparent border-b border-white/25'
        }`}
      >
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 py-3 sm:py-4 flex items-center justify-between gap-x-8">
          {/* Brand / Logo */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="inline-flex min-h-11 items-center gap-3 text-left font-semibold tracking-tight text-[#f7f8ff] hover:text-[#cbd6ff] transition-colors cursor-pointer whitespace-nowrap"
            aria-label="Về đầu trang"
          >
            <span aria-hidden="true" className="size-2 rotate-45 bg-[#cbd6ff] shrink-0" />
            <span>{PROFILE.brandName}</span>
          </button>

          {/* Desktop Navigation (>= 768px) */}
          <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-x-6 lg:gap-x-10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex min-h-11 items-center text-sm font-medium underline-offset-8 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#f7f8ff] underline decoration-[#cbd6ff] decoration-2'
                      : 'text-[#edf1ff]/85 hover:text-[#f7f8ff] hover:underline'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Meta Label */}
          <span className="hidden lg:block font-mono text-[13px] tracking-[0.12em] uppercase text-[#d8e1ff] whitespace-nowrap">
            Việt Nam / GMT+7
          </span>

          {/* Mobile Hamburger Button (< 768px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#f7f8ff] hover:bg-white/10 transition-colors cursor-pointer"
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
          className={`md:hidden overflow-hidden transition-all duration-250 ease-out border-t border-[#435591] bg-[#0d1430]/98 ${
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
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-[#1a285b] text-[#f7f8ff]'
                      : 'text-[#dbe2ff] hover:bg-[#1a285b]/60 hover:text-[#f7f8ff]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span aria-hidden="true" className="size-2 rotate-45 bg-[#cbd6ff]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-[#070b1d]/60 backdrop-blur-[2px] md:hidden"
        />
      )}
    </>
  );
}
