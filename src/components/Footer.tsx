const LINKTREE_URL = 'https://linktr.ee/dddd00000';

interface FooterProps {
  onNavigate?: (href: string) => void;
  showBackToHome?: boolean;
  variant?: 'dark' | 'light';
}

function go(href: string, onNavigate?: (href: string) => void) {
  if (href.startsWith('http') || href.startsWith('mailto:')) {
    window.open(href, href.startsWith('mailto:') ? '_self' : '_blank', 'noopener,noreferrer');
    return;
  }
  if (onNavigate) {
    onNavigate(href);
    return;
  }
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function Footer({
  onNavigate,
  showBackToHome = true,
  variant = 'dark',
}: FooterProps) {
  const isLight = variant === 'light';

  return (
    <footer
      style={
        isLight
          ? { backgroundColor: '#FFFFFF', color: '#171717' }
          : { backgroundColor: '#000000', color: '#FFFFFF' }
      }
      className={`relative z-10 w-full select-none ${
        isLight ? 'bg-white text-neutral-900' : 'bg-black text-white'
      }`}
    >
      <div className="w-full px-6 sm:px-9 md:px-12 py-8 md:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <ul
            style={{ color: isLight ? '#262626' : 'rgba(255, 255, 255, 0.9)' }}
            className={`flex flex-col gap-0.5 font-sans text-xs font-normal ${
              isLight ? 'text-neutral-800' : 'text-white/90'
            }`}
          >
            <li>
              <button
                type="button"
                onClick={() => go(LINKTREE_URL, onNavigate)}
                className={`transition-colors duration-300 cursor-pointer ${
                  isLight ? 'hover:text-black/50' : 'hover:text-neutral-500'
                }`}
              >
                Links
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => go('/contact', onNavigate)}
                className={`transition-colors duration-300 cursor-pointer ${
                  isLight ? 'hover:text-black/50' : 'hover:text-neutral-500'
                }`}
              >
                Contact Me
              </button>
            </li>
          </ul>

          <div className="flex flex-col justify-end gap-1 sm:items-end">
            {showBackToHome && (
              <button
                type="button"
                onClick={() => go('/', onNavigate)}
                style={{ color: isLight ? '#404040' : 'rgba(255, 255, 255, 0.8)' }}
                className={`font-sans text-xs font-normal transition-colors duration-300 cursor-pointer self-start sm:self-end ${
                  isLight
                    ? 'text-neutral-700 hover:text-black/50'
                    : 'text-white/80 hover:text-neutral-500'
                }`}
              >
                Back to home
              </button>
            )}
            <div
              style={{ color: isLight ? '#262626' : 'rgba(255, 255, 255, 0.9)' }}
              className={`font-sans text-xs font-normal sm:text-right ${
                isLight ? 'text-neutral-800' : 'text-white/90'
              }`}
            >
              © 2026 Davide Nigro — All signals reserved
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}