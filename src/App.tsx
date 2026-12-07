import { useCallback, useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import { ContactPage } from '@/components/ContactPage';
import { AboutPage, ArchivePage, DemoPage, GalleryPage, PortfolioPage } from '@/components/StandalonePages';

const LINKTREE_URL = 'https://linktr.ee/dddd00000';
const NEVER1_LOOP_VIDEO_URL =
  'https://github.com/theyhateddavid/Portfolio/releases/download/v1.0.0-video/Never1-loop.mp4';

function navigate(href: string): void {
  if (href.startsWith('http') || href.startsWith('mailto:')) {
    window.open(href, href.startsWith('mailto:') ? '_self' : '_blank', 'noopener,noreferrer');
    return;
  }
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function formatMetaCaption(meta: string) {
  const parts = meta.split('&');
  if (parts.length === 1) return meta;

  return (
    <>
      {parts[0].trim()}
      <span className="mx-1.5">/</span>
      {parts.slice(1).join('&').trim()}
    </>
  );
}

function HomeBackgroundVideo() {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    const updateMatch = () => setIsMobile(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  if (isMobile) {
    // Orientamento verticale solo su mobile: ruota il video di -90deg per riempire lo schermo
    return (
      <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center bg-black overflow-hidden">
        <div className="relative h-[100vw] w-[100vh] -rotate-90 flex items-center justify-center shrink-0">
          <video
            className="w-full h-full object-cover opacity-90"
            src={NEVER1_LOOP_VIDEO_URL}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center bg-black overflow-hidden">
      <video
        className="w-full h-auto min-h-full object-contain opacity-90"
        src={NEVER1_LOOP_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
    </div>
  );
}

function Home() {
  const [menuWidthPx, setMenuWidthPx] = useState<number | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  const archiveItems = [
    { index: '01', label: 'Music', meta: 'Releases', href: '/music' },
    { index: '02', label: 'Artist', meta: 'Happenings', href: '/artist' },
    { index: '03', label: 'Gallery', meta: 'Visual Identity', href: '/gallery' },
    { index: '04', label: 'Works', meta: 'Selected Material', href: '/works' },
    { index: '05', label: 'About', meta: 'Profile', href: '/about' },
  ];

  const syncMenuWidthToTitle = useCallback(() => {
    const titleEl = titleRef.current;
    if (!titleEl) return;
    const width = Math.round(titleEl.getBoundingClientRect().width);
    if (width > 0) {
      setMenuWidthPx((prev) => (prev === width ? prev : width));
    }
  }, []);

  useEffect(() => {
    syncMenuWidthToTitle();

    const resizeObserver = new ResizeObserver(() => {
      syncMenuWidthToTitle();
    });
    if (titleRef.current) {
      resizeObserver.observe(titleRef.current);
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(syncMenuWidthToTitle);
    }

    window.addEventListener('resize', syncMenuWidthToTitle);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', syncMenuWidthToTitle);
    };
  }, [syncMenuWidthToTitle]);

  return (
    <div id="top" className="relative h-screen w-full overflow-hidden bg-black">
      <HomeBackgroundVideo />

      {/* Velo scuro uniforme per garantire leggibilità su particelle e filamenti */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-black/40"
        aria-hidden="true"
      />

      <div className="relative z-10 h-full overflow-hidden flex flex-col justify-between">
        <div>
          <div className="home-top-only">
            <Header />
          </div>

          <main className="w-full px-6 sm:px-9 md:px-12 pt-28 sm:pt-24 md:pt-32">
            <div
              style={menuWidthPx !== null ? { width: `${menuWidthPx}px` } : undefined}
              className="relative w-fit select-none"
            >
              {/* Titolo grande, riga e lista nascosti solo su mobile */}
              <div className="hidden sm:block">
                <div className="flex items-baseline justify-between">
                  <h1
                    ref={titleRef}
                    className="!normal-case font-sans text-5xl sm:text-7xl md:text-9xl font-black leading-none tracking-[-0.1em] md:tracking-[-0.11em] text-white w-fit"
                  >
                    dddd00000
                  </h1>
                </div>

                <div className="mt-4 md:mt-6 flex items-center">
                  <div
                    aria-hidden="true"
                    className="w-[calc(100%+44px)] h-[1.5px] md:h-[2px] bg-white/35"
                  />
                </div>

                <ul className="mt-0.5 w-full">
                  {archiveItems.map((item, idx) => {
                    const hasBottomLine = idx < archiveItems.length - 1;

                    return (
                      <li key={item.index}>
                        <button
                          type="button"
                          onClick={() => navigate(item.href)}
                          className="group relative w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="flex-1 min-w-0 flex flex-col">
                            <div className="py-2.5 flex items-center justify-between gap-3">
                              <span className="font-sans text-xs md:text-sm font-bold tracking-tight leading-none text-white/85 shrink-0">
                                {item.label}
                              </span>

                              <span
                                style={{ wordSpacing: '0.16em' }}
                                className="font-sans text-[11px] md:text-xs font-normal leading-none tracking-[-0.03em] text-neutral-400 group-hover:text-white transition-colors duration-300 ease-out text-right whitespace-nowrap"
                              >
                                {formatMetaCaption(item.meta)}
                              </span>
                            </div>

                            {hasBottomLine && (
                              <div
                                aria-hidden="true"
                                className="w-full h-[1px] bg-white/25"
                              />
                            )}
                          </div>

                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 flex items-center justify-center"
                          >
                            <span className="h-[4px] w-[4px] rounded-full bg-white/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer fisso in basso solo per la Home */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 pt-10 select-none">
        <footer className="w-full text-white bg-gradient-to-t from-black/85 via-black/35 to-transparent">
          <div className="w-full px-6 sm:px-9 md:px-12 py-5 sm:py-6 md:py-7">
            <div className="flex flex-col gap-4 sm:gap-5 sm:flex-row sm:items-end sm:justify-between">
              <ul className="flex flex-col gap-0.5 font-sans text-[11px] sm:text-xs font-normal text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate(LINKTREE_URL)}
                    className="pointer-events-auto opacity-35 hover:opacity-100 transition-opacity duration-300 ease-out cursor-pointer"
                  >
                    Links
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/contacts')}
                    className="pointer-events-auto opacity-35 hover:opacity-100 transition-opacity duration-300 ease-out cursor-pointer"
                  >
                    Contact Me
                  </button>
                </li>
              </ul>

              <div className="pointer-events-auto font-sans text-[11px] sm:text-xs font-normal text-white/90 opacity-35 hover:opacity-100 transition-opacity duration-300 ease-out sm:text-right">
                © 2026 Davide Nigro — All signals reserved
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style>{`
        .home-top-only header {
          background: transparent !important;
          backdrop-filter: none !important;
          border: 0 !important;
        }
        .home-top-only header > div:first-child > nav {
          display: none !important;
        }
      `}</style>
    </div>
  );
}

function PageForPath({ path }: { path: string }) {
  if (path === '/music' || path === '/demo') return <DemoPage />;
  if (path === '/artist' || path === '/portfolio') return <PortfolioPage />;
  if (path === '/gallery') return <GalleryPage />;
  if (path === '/works' || path === '/archive') return <ArchivePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/contacts' || path === '/contact') return <ContactPage />;
  return <Home />;
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, '') || '/');

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname.replace(/\/$/, '') || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isGallery = path === '/gallery';

  return (
    <div
      key={path}
      className={`page-transition min-h-screen w-full ${
        isGallery ? 'bg-white text-neutral-950' : ''
      }`}
    >
      <PageForPath path={path} />
    </div>
  );
}