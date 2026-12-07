import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Music', href: '/music' },
  { label: 'Artist', href: '/artist' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Works', href: '/works' },
  { label: 'About', href: '/about' },
];

function getPath(): string {
  return window.location.pathname.replace(/\/$/, '') || '/';
}

function navigate(href: string): void {
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

function MarqueeSegment({ isGallery }: { isGallery: boolean }) {
  const textColor = isGallery ? 'text-white' : 'text-neutral-950';

  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          className={`text-[11px] md:text-[12px] font-semibold leading-none select-none inline-flex items-center ${textColor}`}
        >
          <span
            className={`lowercase font-semibold tracking-[-0.03em] inline-block origin-left scale-x-[1.15] md:scale-x-[1.18] ${textColor}`}
          >
            dddd00000
          </span>
          <span
            className={`text-xs md:text-sm leading-none ml-10 md:ml-12 mr-8 md:mr-10 shrink-0 inline-block ${textColor}`}
          >
            •
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePath, setActivePath] = useState(getPath);

  useEffect(() => {
    const onNavigate = () => {
      setActivePath(getPath());
      setMobileOpen(false);
    };
    window.addEventListener('popstate', onNavigate);
    return () => window.removeEventListener('popstate', onNavigate);
  }, []);

  const handleNavigation = (href: string): void => {
    navigate(href);
    setMobileOpen(false);
  };

  const isGallery = activePath === '/gallery';

  return (
    <>
      <style>{`
        @keyframes ddddMarqueeSeamless {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .dddd-marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: ddddMarqueeSeamless 28s linear infinite;
        }
      `}</style>

      {/* Barretta grigia superiore sottile costante su tutte le pagine */}
      <div
        className="fixed top-0 left-0 right-0 z-[70] h-[1.5px] bg-[#2F3136] pointer-events-none select-none"
        aria-hidden="true"
      />

      {/* Barra breaking news: nera con testo bianco su /gallery, bianca con testo nero sulle altre pagine */}
      <div
        className={`fixed top-[1.5px] left-0 right-0 z-[60] h-6 md:h-7 flex items-center overflow-hidden transition-colors duration-300 ${
          isGallery ? 'bg-black text-white' : 'bg-white text-neutral-950'
        }`}
        style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
      >
        <div className="dddd-marquee-track">
          <MarqueeSegment isGallery={isGallery} />
          <MarqueeSegment isGallery={isGallery} />
        </div>
      </div>

      {/* Barretta grigia inferiore sottile identica sotto la barra breaking news */}
      <div
        className="fixed top-[25.5px] md:top-[29.5px] left-0 right-0 z-[70] h-[1.5px] bg-[#2F3136] pointer-events-none select-none"
        aria-hidden="true"
      />

      {/* Menu principale allineato al filo destro con lo stesso margine della griglia gallery */}
      <header
        className={`fixed top-[36px] md:top-[44px] left-0 right-0 z-40 transition-colors duration-300 ${
          isGallery ? 'bg-white' : 'bg-black'
        }`}
        style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
      >
        <div className="w-full px-5 sm:px-9 md:px-12 h-12 md:h-16 flex items-center justify-end">
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => {
              const isActive = activePath === item.href;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.href)}
                  style={{
                    textDecorationThickness: '0.4px',
                    textUnderlineOffset: '3px',
                  }}
                  className={`text-base font-semibold tracking-[-0.03em] leading-none transition-colors duration-300 cursor-pointer ${
                    isGallery
                      ? isActive
                        ? 'text-neutral-950 underline decoration-neutral-950/75'
                        : 'text-neutral-500 hover:text-neutral-950 no-underline'
                      : isActive
                        ? 'text-white underline decoration-white/75'
                        : 'text-neutral-400 hover:text-white no-underline hover:no-underline'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            className={`md:hidden text-[11px] font-semibold tracking-[-0.02em] leading-none transition-colors duration-300 cursor-pointer ${
              isGallery
                ? 'text-neutral-950 hover:text-neutral-600'
                : 'text-white hover:text-neutral-300'
            }`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Menu Mobile ad albero minimal senza riquadro e con animazione fluida */}
        <nav
          aria-label="Mobile menu"
          aria-hidden={!mobileOpen}
          className={`md:hidden relative z-50 bg-transparent px-5 sm:px-9 pb-3 flex justify-end transition-all duration-200 ease-out ${
            mobileOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-1.5 pointer-events-none'
          }`}
        >
          <div
            className={`border-r pr-3 flex flex-col items-end gap-2 ${
              isGallery ? 'border-neutral-300' : 'border-neutral-700'
            }`}
          >
            {navItems.map((item) => {
              const isActive = activePath === item.href;
              return (
                <button
                  key={item.label}
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => handleNavigation(item.href)}
                  style={{
                    textDecorationThickness: '0.4px',
                    textUnderlineOffset: '2.5px',
                  }}
                  className={`text-right text-xs font-semibold tracking-[-0.02em] leading-tight transition-colors duration-300 cursor-pointer ${
                    isGallery
                      ? isActive
                        ? 'text-neutral-950 underline decoration-neutral-950/75'
                        : 'text-neutral-500 hover:text-neutral-950 no-underline'
                      : isActive
                        ? 'text-white underline decoration-white/75'
                        : 'text-neutral-400 hover:text-white no-underline'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>
    </>
  );
}