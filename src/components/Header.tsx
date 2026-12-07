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
          className={`text-[12px] font-semibold leading-none select-none inline-flex items-center ${textColor}`}
        >
          <span
            className={`lowercase font-semibold tracking-[-0.03em] inline-block origin-left scale-x-[1.18] ${textColor}`}
          >
            dddd00000
          </span>
          <span
            className={`text-sm leading-none ml-12 mr-10 shrink-0 inline-block ${textColor}`}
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
        className={`fixed top-[1.5px] left-0 right-0 z-[60] h-7 flex items-center overflow-hidden transition-colors duration-300 ${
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
        className="fixed top-[29.5px] left-0 right-0 z-[70] h-[1.5px] bg-[#2F3136] pointer-events-none select-none"
        aria-hidden="true"
      />

      {/* Menu principale allineato al filo destro con lo stesso margine della griglia gallery */}
      <header
        className={`fixed top-[44px] left-0 right-0 z-40 backdrop-blur-[4px] transition-colors duration-300 ${
          isGallery ? 'bg-white/90' : 'bg-[#010B13]/40'
        }`}
        style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
      >
        <div className="w-full px-6 sm:px-9 md:px-12 h-16 flex items-center justify-end">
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
            className={`md:hidden text-xs px-3.5 py-2 tracking-wider ${
              isGallery
                ? 'text-neutral-950 border border-neutral-300 bg-white'
                : 'text-white border border-[#353839] bg-[#1B1B1B]'
            }`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileOpen && (
          <nav
            className={`md:hidden backdrop-blur-md border-b ${
              isGallery
                ? 'bg-white/95 border-neutral-200'
                : 'bg-[#1B1B1B]/95 border-[#353839]'
            }`}
          >
            <div className="px-6 sm:px-9 py-6 flex flex-col gap-5">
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
                    className={`text-left text-lg font-semibold tracking-[-0.03em] transition-colors duration-300 ${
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
            </div>
          </nav>
        )}
      </header>
    </>
  );
}