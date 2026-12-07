import { useEffect, useState, type ReactNode } from 'react';
import Header from '@/components/Header';

const LINKTREE_URL = 'https://linktr.ee/dddd00000';

interface PageLayoutProps {
  children: ReactNode;
  title: string;
  intro: string;
  index: string;
  theme?: 'dark' | 'light';
  hideHeaderBlock?: boolean;
  lightFooter?: boolean;
}

function goTo(href: string) {
  if (href.startsWith('http') || href.startsWith('mailto:')) {
    window.open(href, href.startsWith('mailto:') ? '_self' : '_blank', 'noopener,noreferrer');
    return;
  }
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function isAudioPlayerRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = window.location.search.toLowerCase();
  return (
    path.includes('/demo') ||
    path.includes('audio') ||
    path.includes('music') ||
    path.includes('player') ||
    hash.includes('demo') ||
    hash.includes('audio') ||
    hash.includes('music') ||
    hash.includes('player') ||
    search.includes('demo') ||
    search.includes('audio') ||
    search.includes('music') ||
    search.includes('player')
  );
}

export default function PageLayout({
  children,
  title,
  intro,
  theme = 'dark',
  hideHeaderBlock = false,
  lightFooter = false,
}: PageLayoutProps) {
  const isLight = theme === 'light';
  const [autoAudioFooter, setAutoAudioFooter] = useState<boolean>(() => isAudioPlayerRoute());

  useEffect(() => {
    const syncRoute = () => setAutoAudioFooter(isAudioPlayerRoute());
    syncRoute();
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const useLightFooter = lightFooter || autoAudioFooter;

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-clip transition-colors duration-300 ${
        isLight ? 'bg-white text-neutral-950' : ''
      }`}
    >
      <div className="relative z-10">
        <Header />
        <main
          className={`w-full px-5 sm:px-9 md:px-12 pb-14 md:pb-20 ${
            hideHeaderBlock ? 'pt-24 md:pt-32' : 'pt-28 md:pt-40'
          }`}
        >
          {!hideHeaderBlock && (
            <div className="mb-8 md:mb-12 max-w-3xl">
              <h1
                className={`!normal-case font-sans text-3xl sm:text-5xl md:text-7xl font-black tracking-[-0.08em] md:tracking-[-0.11em] ${
                  isLight ? 'text-neutral-950' : 'text-ink-50'
                }`}
              >
                {title}
              </h1>
              {intro && (
                <p
                  className={`mt-3 md:mt-6 font-sans text-xs sm:text-sm md:text-lg leading-[1.6] md:leading-[1.7] whitespace-normal md:whitespace-nowrap ${
                    isLight ? 'text-neutral-950' : 'text-ink-200'
                  }`}
                >
                  {intro}
                </p>
              )}
            </div>
          )}
          {children}
        </main>
        <footer
          style={
            useLightFooter
              ? { backgroundColor: '#FFFFFF', color: '#171717' }
              : undefined
          }
          className={`w-full select-none ${
            useLightFooter
              ? 'bg-white text-neutral-900'
              : isLight
                ? 'bg-black text-white'
                : 'bg-[#141414] text-white'
          }`}
        >
          <div className="w-full px-5 sm:px-9 md:px-12 py-7 md:py-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <ul
                style={useLightFooter ? { color: '#262626' } : undefined}
                className={`flex flex-col gap-0.5 font-sans text-xs font-normal ${
                  useLightFooter ? 'text-neutral-800' : 'text-white/90'
                }`}
              >
                <li>
                  <button
                    type="button"
                    onClick={() => goTo(LINKTREE_URL)}
                    className={`transition-colors duration-300 cursor-pointer ${
                      useLightFooter ? 'hover:text-black/50' : 'hover:text-neutral-500'
                    }`}
                  >
                    Links
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goTo('/contact')}
                    className={`transition-colors duration-300 cursor-pointer ${
                      useLightFooter ? 'hover:text-black/50' : 'hover:text-neutral-500'
                    }`}
                  >
                    Contact Me
                  </button>
                </li>
              </ul>

              <div className="flex flex-col justify-end gap-1 sm:items-end">
                <button
                  type="button"
                  onClick={() => goTo('/')}
                  style={useLightFooter ? { color: '#404040' } : undefined}
                  className={`font-sans text-xs font-normal transition-colors duration-300 cursor-pointer self-start sm:self-end ${
                    useLightFooter
                      ? 'text-neutral-700 hover:text-black/50'
                      : 'text-white/80 hover:text-neutral-500'
                  }`}
                >
                  Back to home
                </button>
                <div
                  style={useLightFooter ? { color: '#262626' } : undefined}
                  className={`font-sans text-xs font-normal sm:text-right ${
                    useLightFooter ? 'text-neutral-800' : 'text-white/90'
                  }`}
                >
                  © 2026 Davide Nigro — All signals reserved
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}