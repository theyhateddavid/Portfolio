import { useCallback, useEffect, useRef, useState } from 'react';

export interface PlatformLinks {
  bandcamp?: string;
  spotify?: string;
  appleMusic?: string;
  soundcloud?: string;
}

export interface EpRelease {
  id: string;
  title: string;
  bandcampEmbedSrc: string;
  mobileBandcampEmbedSrc?: string;
  bandcampHref: string;
  bandcampLinkText: string;
  embedHeight: number;
  mobileEmbedHeight?: number;
  galleryImages?: { src: string; alt: string }[];
  label?: string;
  genre?: string;
  details?: string;
  platforms: PlatformLinks;
}

export interface ReleaseItem {
  id: string;
  title: string;
  trackTitle?: string;
  tag?: string;
  description?: string;
  bandcampEmbedSrc?: string;
  embedHeight?: number;
  embedMaxWidth?: number;
  platforms: PlatformLinks;
}

interface AudioPlayerProps {
  onNavigate?: (href: string) => void;
  showBackToHome?: boolean;
}

const COMPACT_HEIGHT = 376;
const MOBILE_SINGLE_HEIGHT = 166;

const SOUNDCLOUD_DEMOS_ID = 'soundcloud-latest-demos';
const SOUNDCLOUD_DEMOS_URL =
  'https://soundcloud.com/dddd00000/sets/latest-demos/s-ZIioBsSdGOK';
const SOUNDCLOUD_DEMOS_EMBED_SRC =
  'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%3Aplaylists%3A2313920067%3Fsecret_token%3Ds-ZIioBsSdGOK&color=%2349444b&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false';

const featuredEp: EpRelease = {
  id: 'marna–ep',
  title: 'Marna—EP',
  bandcampEmbedSrc:
    'https://bandcamp.com/EmbeddedPlayer/album=3271132267/size=large/bgcol=333333/linkcol=ffffff/artwork=small/transparent=true/',
  mobileBandcampEmbedSrc:
    'https://bandcamp.com/EmbeddedPlayer/album=3271132267/size=large/bgcol=333333/linkcol=ffffff/artwork=large/transparent=true/',
  bandcampHref: 'https://dddd00000.bandcamp.com/album/marna',
  bandcampLinkText: 'Marna by dddd00000',
  embedHeight: 208,
  mobileEmbedHeight: 495,
  label: '@Obriyrecords — 2026',
  genre: 'Leftfield  /  Deep Techno  /  Dark Dub',
  platforms: {
    bandcamp: 'https://dddd00000.bandcamp.com/album/marna',
  },
};

const featuredRightEp: EpRelease = {
  id: '127va005-soft-core-ep',
  title: "Grains Of Memory — 127VA005 'soft core'",
  bandcampEmbedSrc:
    'https://bandcamp.com/EmbeddedPlayer/album=2902481641/size=large/bgcol=ffffff/linkcol=333333/tracklist=false/transparent=true/',
  bandcampHref: 'https://area127.bandcamp.com/album/127va005-soft-core',
  bandcampLinkText: '127VA005 - soft core by Various Artists',
  embedHeight: 620,
  galleryImages: [
    { src: '/images/VAartw2.jpg', alt: '127VA005 soft core artwork' },
    { src: '/images/VAThumb.jpg', alt: '127VA005 CD' },
  ],
  label: '@Area127 — 2026',
  genre: 'Ambient  /  Drone  /  Various Artists',
  platforms: {
    bandcamp: 'https://area127.bandcamp.com/album/127va005-soft-core',
  },
};

const releases: ReleaseItem[] = [
  {
    id: 'nebulae-faultline',
    title: 'Nebulæ // Faultline',
    trackTitle: 'Nebulæ // Faultline',
    tag: 'Breakbeat  /  Bass',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=3827413516/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/nebul-faultline',
    },
  },
  {
    id: 'adan',
    title: 'Adan',
    trackTitle: 'Adan',
    tag: 'Ambient  /  Drone',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=195946594/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/adan',
    },
  },
  {
    id: 'asemic-dust',
    title: 'Asemic Dust',
    trackTitle: 'Asemic Dust',
    tag: 'Techno  /  Leftfield  /  Dubstep',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=2539197996/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/asemic-dust',
    },
  },
  {
    id: 'lost-exuviae',
    title: 'Lost Exuviæ',
    trackTitle: 'Lost Exuviæ',
    tag: 'Techno  /  Leftfield  /  Dubstep',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=139449008/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/lost-exuvi',
    },
  },
  {
    id: 'aaaxxx3away',
    title: 'AAAxXX3away',
    trackTitle: 'AAAxXX3away',
    tag: 'IDM  /  Breakbeat',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=3826070916/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/aaaxxx3away',
    },
  },
  {
    id: 'geosmin',
    title: 'Ge0smin',
    trackTitle: 'Ge0smin',
    tag: 'Ambient  /  Drone',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=2055657767/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/ge0smin',
    },
  },
  {
    id: 'outer-space',
    title: '0uterSpace',
    trackTitle: '0uterSpace',
    tag: 'IDM  /  Breakbeat',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=1792630825/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/0uterspace',
    },
  },
  {
    id: 'sfiora',
    title: 'Sfi0ra',
    trackTitle: 'Sfi0ra',
    tag: 'Ambient  /  Drone',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=3066843161/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/sfi0ra',
    },
  },
  {
    id: 'koyaanis',
    title: 'Koyaanis',
    trackTitle: 'Koyaanis',
    tag: 'Ambient  /  Drone',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=1423689189/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/koyaanis',
    },
  },
  {
    id: 'composite',
    title: 'Composite',
    trackTitle: 'Composite',
    tag: 'IDM  /  Techno',
    bandcampEmbedSrc:
      'https://bandcamp.com/EmbeddedPlayer/track=135564465/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/transparent=true/',
    embedHeight: COMPACT_HEIGHT,
    platforms: {
      bandcamp: 'https://dddd00000.bandcamp.com/track/composite',
    },
  },
];

export default function AudioPlayer({ onNavigate: _onNavigate, showBackToHome: _showBackToHome = true }: AudioPlayerProps) {
  const [selectedId, setSelectedId] = useState<string>(featuredEp.id);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [epBoxWidthPx, setEpBoxWidthPx] = useState<number | null>(null);
  const [epPlayerLeftPx, setEpPlayerLeftPx] = useState<number>(0);
  const [epPlayerWidthPx, setEpPlayerWidthPx] = useState<number>(700);
  const [epTextShiftRightPx, setEpTextShiftRightPx] = useState<number>(0);
  const [vaLeftInsetPx, setVaLeftInsetPx] = useState<number>(24);
  const [vaRightInsetPx, setVaRightInsetPx] = useState<number>(24);
  const [vaRowHeightPx, setVaRowHeightPx] = useState<number>(520);
  const [vaPlayerWidthPx, setVaPlayerWidthPx] = useState<number>(460);
  const [singlesLabelLeftPx, setSinglesLabelLeftPx] = useState<number>(0);
  const [singlesBoxWidthPx, setSinglesBoxWidthPx] = useState<number | null>(null);

  const outerContainerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const epBoxRef = useRef<HTMLDivElement | null>(null);
  const epTextBlockRef = useRef<HTMLDivElement | null>(null);
  const marnaPlayerWrapRef = useRef<HTMLDivElement | null>(null);
  const vaSectionRef = useRef<HTMLElement | null>(null);
  const vaRowRef = useRef<HTMLDivElement | null>(null);
  const vaPlayerRef = useRef<HTMLDivElement | null>(null);
  const vaImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const singlesSectionRef = useRef<HTMLElement | null>(null);
  const nebulaeCardRef = useRef<HTMLElement | null>(null);
  const asemicCardRef = useRef<HTMLElement | null>(null);
  const geosminCardRef = useRef<HTMLElement | null>(null);

  const syncEpLayout = useCallback(() => {
    const desktop = window.innerWidth >= 768;
    setIsDesktop(desktop);

    if (!desktop) {
      setEpBoxWidthPx(null);
      setEpPlayerLeftPx(0);
      setEpTextShiftRightPx(0);
      setSinglesLabelLeftPx(0);
      setSinglesBoxWidthPx(null);
      return;
    }

    const sectionEl = sectionRef.current;
    const epBoxEl = epBoxRef.current;
    const epTextEl = epTextBlockRef.current;
    const playerWrapEl = marnaPlayerWrapRef.current;
    const asemicEl = asemicCardRef.current;
    const vaPlayerEl = vaPlayerRef.current;

    const explicitRef = document.querySelector<HTMLElement>('[data-align-ref]');
    const headingRef = explicitRef ?? document.querySelector<HTMLElement>('h1');
    const targetLeft = headingRef?.getBoundingClientRect().left;

    const navEl =
      document.querySelector<HTMLElement>('[data-nav-right-ref]') ??
      document.querySelector<HTMLElement>('header nav');
    const containerRight = outerContainerRef.current?.getBoundingClientRect().right;

    if (sectionEl && epBoxEl) {
      const sectionRect = sectionEl.getBoundingClientRect();
      const sectionLeft = sectionRect.left;
      const vaPlayerLeft = vaPlayerEl?.getBoundingClientRect().left;
      const asemicRight = asemicEl?.getBoundingClientRect().right;

      const targetRight =
        typeof vaPlayerLeft === 'number' && vaPlayerLeft > sectionLeft
          ? vaPlayerLeft
          : typeof asemicRight === 'number' && asemicRight > sectionLeft
            ? asemicRight
            : null;

      if (typeof targetRight === 'number') {
        const maxSectionWidth = Math.round(sectionRect.width);
        const nextWidth = Math.min(
          maxSectionWidth,
          Math.max(320, Math.round(targetRight - sectionLeft))
        );
        setEpBoxWidthPx((prev) => (prev === nextWidth ? prev : nextWidth));
      }

      if (playerWrapEl && typeof targetLeft === 'number') {
        const boxLeft = epBoxEl.getBoundingClientRect().left;
        const nextLeft = Math.max(0, Math.round(targetLeft - boxLeft));
        setEpPlayerLeftPx((prev) => (prev === nextLeft ? prev : nextLeft));

        const textWidth = epTextEl?.getBoundingClientRect().width ?? 290;
        const boxRight =
          typeof targetRight === 'number'
            ? Math.min(sectionRect.right, Math.max(boxLeft + 320, targetRight))
            : epBoxEl.getBoundingClientRect().right;
        const gapBeforeTextPx = 56;
        const availableForPlayer = Math.round(
          boxRight - (boxLeft + nextLeft) - textWidth - gapBeforeTextPx
        );
        const nextPlayerWidth = Math.max(320, Math.min(960, availableForPlayer));
        setEpPlayerWidthPx((prev) => (prev === nextPlayerWidth ? prev : nextPlayerWidth));
      }
    }

    const vaSectionEl = vaSectionRef.current;
    const rightTarget = navEl
      ? navEl.getBoundingClientRect().right
      : typeof containerRight === 'number'
        ? containerRight - 16
        : vaSectionEl
          ? vaSectionEl.getBoundingClientRect().right - 24
          : window.innerWidth - 24;

    if (vaSectionEl) {
      const vaRect = vaSectionEl.getBoundingClientRect();
      const computedLeftInset =
        typeof targetLeft === 'number'
          ? Math.max(16, Math.round(targetLeft - vaRect.left))
          : 24;
      setVaLeftInsetPx((prev) => (prev === computedLeftInset ? prev : computedLeftInset));

      const computedRightInset = Math.max(16, Math.round(vaRect.right - rightTarget));
      setVaRightInsetPx((prev) => (prev === computedRightInset ? prev : computedRightInset));

      const availableWidth = Math.max(
        480,
        Math.round(rightTarget - (vaRect.left + computedLeftInset))
      );
      const gapPx = 20;
      const imgElements = vaImgRefs.current.filter(
        (el): el is HTMLImageElement => el !== null && el.naturalHeight > 0
      );

      let ratioSum = 0;
      for (const imgEl of imgElements) {
        ratioSum += imgEl.naturalWidth / imgEl.naturalHeight;
      }

      const playerAspectRatio = 0.82;
      const totalRatio = ratioSum + playerAspectRatio;

      if (totalRatio > 0) {
        const totalGaps = gapPx * 2;
        const targetHeight = Math.min(
          680,
          Math.max(420, Math.round((availableWidth - totalGaps) / totalRatio))
        );
        const nextPlayerWidth = Math.max(
          360,
          Math.min(580, availableWidth - Math.round(targetHeight * ratioSum) - totalGaps)
        );

        setVaRowHeightPx((prev) => (prev === targetHeight ? prev : targetHeight));
        setVaPlayerWidthPx((prev) => (prev === nextPlayerWidth ? prev : nextPlayerWidth));
      }
    }

    if (epTextEl) {
      const secondImgRight = vaImgRefs.current[1]?.getBoundingClientRect().right;
      const textRect = epTextEl.getBoundingClientRect();
      const currentShift = epTextShiftRightPx;
      const unshiftedRight = textRect.right - currentShift;

      if (typeof secondImgRight === 'number' && secondImgRight > 0) {
        const maxSafeShift = Math.max(0, window.innerWidth - textRect.width - 24);
        const desiredShift = Math.max(0, Math.round(secondImgRight - unshiftedRight));
        const safeShift = Math.min(maxSafeShift, desiredShift);
        setEpTextShiftRightPx((prev) => (prev === safeShift ? prev : safeShift));
      } else {
        setEpTextShiftRightPx((prev) => (prev === 0 ? prev : 0));
      }
    }

    const singlesEl = singlesSectionRef.current;
    if (singlesEl) {
      const singlesRect = singlesEl.getBoundingClientRect();
      const nebulaeEl = nebulaeCardRef.current;
      if (nebulaeEl) {
        const nebulaeLeft = nebulaeEl.getBoundingClientRect().left;
        const leadIntoNebulaePx = -24;
        const boxStart = Math.max(
          0,
          Math.round(nebulaeLeft - singlesRect.left) + leadIntoNebulaePx
        );
        const nextBoxWidth = Math.max(
          320,
          Math.round(singlesRect.right - (singlesRect.left + boxStart))
        );
        setSinglesBoxWidthPx((prev) => (prev === nextBoxWidth ? prev : nextBoxWidth));

        const geosminLeft = geosminCardRef.current?.getBoundingClientRect().left;
        const maxLabelStart = Math.max(0, Math.round(singlesRect.width - 360));
        const rawLabelStart =
          typeof geosminLeft === 'number'
            ? Math.round(geosminLeft - singlesRect.left)
            : boxStart + 920;
        const labelStart = Math.min(maxLabelStart, Math.max(0, rawLabelStart));
        setSinglesLabelLeftPx((prev) => (prev === labelStart ? prev : labelStart));
      }
    }
  }, [epTextShiftRightPx]);

  useEffect(() => {
    syncEpLayout();

    const resizeObserver = new ResizeObserver(() => {
      syncEpLayout();
    });
    resizeObserver.observe(document.body);
    if (sectionRef.current) resizeObserver.observe(sectionRef.current);
    if (epTextBlockRef.current) resizeObserver.observe(epTextBlockRef.current);
    if (vaSectionRef.current) resizeObserver.observe(vaSectionRef.current);
    if (vaRowRef.current) resizeObserver.observe(vaRowRef.current);
    if (vaPlayerRef.current) resizeObserver.observe(vaPlayerRef.current);
    if (vaImgRefs.current[1]) resizeObserver.observe(vaImgRefs.current[1]);
    if (singlesSectionRef.current) resizeObserver.observe(singlesSectionRef.current);
    if (nebulaeCardRef.current) resizeObserver.observe(nebulaeCardRef.current);
    if (asemicCardRef.current) resizeObserver.observe(asemicCardRef.current);
    if (geosminCardRef.current) resizeObserver.observe(geosminCardRef.current);

    const refEl =
      document.querySelector<HTMLElement>('[data-align-ref]') ??
      document.querySelector<HTMLElement>('h1');
    if (refEl) {
      resizeObserver.observe(refEl);
    }

    const navEl =
      document.querySelector<HTMLElement>('[data-nav-right-ref]') ??
      document.querySelector<HTMLElement>('header nav');
    if (navEl) {
      resizeObserver.observe(navEl);
    }

    window.addEventListener('resize', syncEpLayout);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', syncEpLayout);
    };
  }, [syncEpLayout]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.code === 'Space' && !isTyping) {
        e.preventDefault();
        const activeIframe = document.querySelector<HTMLIFrameElement>(
          `iframe[data-release-id="${selectedId}"]`
        );
        activeIframe?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId]);

  const rows: ReleaseItem[][] = [];
  for (let i = 0; i < releases.length; i += 6) {
    rows.push(releases.slice(i, i + 6));
  }

  const activeFeaturedEpSrc =
    !isDesktop && featuredEp.mobileBandcampEmbedSrc
      ? featuredEp.mobileBandcampEmbedSrc
      : featuredEp.bandcampEmbedSrc;

  const activeFeaturedEpHeight =
    !isDesktop && featuredEp.mobileEmbedHeight
      ? featuredEp.mobileEmbedHeight
      : featuredEp.embedHeight;

  return (
    <div ref={outerContainerRef} className="w-full max-w-[1620px] mx-auto px-0 md:px-4">
      {/* 1. Player esteso verso il blocco titolo riducendo il gap grigio scuro */}
      <section
        ref={sectionRef}
        aria-label="Featured EP"
        onMouseDown={() => setSelectedId(featuredEp.id)}
        className="w-full md:w-screen md:relative md:left-1/2 md:right-1/2 md:-ml-[50vw] md:-mr-[50vw] my-1.5 md:my-2 overflow-x-clip"
      >
        <div
          ref={epBoxRef}
          style={isDesktop && epBoxWidthPx !== null ? { width: `${epBoxWidthPx}px` } : undefined}
          className="w-full bg-[#1A1A1A] text-white px-4 py-4 md:px-0 md:py-4 md:pr-8 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 xl:gap-8 overflow-x-clip"
        >
          <div
            ref={marnaPlayerWrapRef}
            style={
              isDesktop
                ? {
                    paddingLeft: `${epPlayerLeftPx}px`,
                    width: `${epPlayerLeftPx + epPlayerWidthPx}px`,
                  }
                : undefined
            }
            className="w-full max-w-full min-w-0 flex-1 md:flex-none md:shrink-0"
          >
            <iframe
              style={{
                border: 0,
                width: isDesktop ? `${epPlayerWidthPx}px` : '100%',
                height: `${activeFeaturedEpHeight}px`,
              }}
              src={activeFeaturedEpSrc}
              data-release-id={featuredEp.id}
              title={`Bandcamp player — ${featuredEp.title}`}
              className="w-full max-w-full bg-transparent block"
              seamless
            >
              <a href={featuredEp.bandcampHref}>{featuredEp.bandcampLinkText}</a>
            </iframe>
          </div>

          <div
            ref={epTextBlockRef}
            style={
              isDesktop
                ? {
                    height: `${featuredEp.embedHeight}px`,
                    transform: `translateX(${epTextShiftRightPx}px)`,
                  }
                : undefined
            }
            className="w-full md:w-fit text-left md:text-right xl:ml-auto xl:pl-6 shrink-0 flex flex-col md:justify-between md:items-end"
          >
            <h2
              style={{
                letterSpacing: '-0.05em',
              }}
              className="font-sans text-xl sm:text-4xl md:text-5xl font-black text-white leading-none"
            >
              <span className="normal-case font-black">Marna—</span>
              <span className="uppercase font-black">EP</span>
            </h2>

            <div className="mt-2 md:mt-4 xl:mt-auto space-y-0.5 font-sans text-[11px] sm:text-xs md:text-sm text-white/90 leading-[1.5] font-normal">
              {featuredEp.genre && <p>{featuredEp.genre}</p>}
              {featuredEp.label && (
                <p className="italic text-white">{featuredEp.label}</p>
              )}
              {featuredEp.details && <p>{featuredEp.details}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Riquadro grigio Grains Of Memory — 127VA005 'soft core' */}
      <section
        ref={vaSectionRef}
        aria-label="Featured Various Artists Release"
        onMouseDown={() => setSelectedId(featuredRightEp.id)}
        className="w-full md:w-screen md:relative md:left-1/2 md:right-1/2 md:-ml-[50vw] md:-mr-[50vw] mt-1.5 md:mt-2 mb-1.5 md:mb-2 overflow-x-clip"
      >
        <div
          style={
            isDesktop
              ? {
                  paddingLeft: `${vaLeftInsetPx}px`,
                  paddingRight: `${vaRightInsetPx}px`,
                }
              : undefined
          }
          className="w-full bg-[#1A1A1A] text-white px-4 py-5 md:px-0 md:pt-24 md:pb-8 flex flex-col gap-3.5 md:gap-5 overflow-x-clip"
        >
          <h2
            style={{
              letterSpacing: '-0.05em',
            }}
            className="font-sans text-xl sm:text-4xl md:text-5xl font-black text-white leading-tight md:leading-none"
          >
            <span
              style={{ wordSpacing: '0.14em' }}
              className="normal-case font-black"
            >
              Grains Of Memory
            </span>
            <span className="uppercase font-black"> — 127VA005 </span>
            <span className="lowercase font-bold">'soft core'</span>
          </h2>

          <div
            ref={vaRowRef}
            className="w-full flex flex-col xl:flex-row xl:items-start gap-3 sm:gap-5"
          >
            {featuredRightEp.galleryImages &&
              featuredRightEp.galleryImages.map((img, idx) => (
                <img
                  key={img.src}
                  ref={(el) => {
                    vaImgRefs.current[idx] = el;
                  }}
                  src={img.src}
                  alt={img.alt}
                  onLoad={syncEpLayout}
                  style={isDesktop ? { height: `${vaRowHeightPx}px` } : undefined}
                  className="w-full max-h-[210px] object-cover md:max-h-none md:object-contain md:w-auto max-w-full shrink-0 block"
                />
              ))}

            <div
              ref={vaPlayerRef}
              style={isDesktop ? { width: `${vaPlayerWidthPx}px` } : undefined}
              className="w-full max-w-full shrink-0 min-w-0"
            >
              <iframe
                style={{
                  border: 0,
                  width: '100%',
                  height: isDesktop ? `${vaRowHeightPx}px` : '400px',
                }}
                src={featuredRightEp.bandcampEmbedSrc}
                data-release-id={featuredRightEp.id}
                title={`Bandcamp player — ${featuredRightEp.title}`}
                className="bg-transparent block"
                seamless
              >
                <a href={featuredRightEp.bandcampHref}>
                  {featuredRightEp.bandcampLinkText}
                </a>
              </iframe>
            </div>
          </div>

          <div className="space-y-0.5 font-sans text-[11px] sm:text-xs md:text-sm text-white/90 leading-[1.5] font-normal">
            {featuredRightEp.genre && <p>{featuredRightEp.genre}</p>}
            {featuredRightEp.label && (
              <p className="italic text-white">{featuredRightEp.label}</p>
            )}
            {featuredRightEp.details && <p>{featuredRightEp.details}</p>}
          </div>
        </div>
      </section>

      {/* 2b. Sezione SoundCloud Private Demos tra Grains Of Memory e Singles */}
      <section
        aria-label="Private Demos on SoundCloud"
        onMouseDown={() => setSelectedId(SOUNDCLOUD_DEMOS_ID)}
        className="w-full md:w-screen md:relative md:left-1/2 md:right-1/2 md:-ml-[50vw] md:-mr-[50vw] my-1.5 md:my-2 overflow-x-clip"
      >
        <div
          style={
            isDesktop
              ? {
                  paddingLeft: `${vaLeftInsetPx}px`,
                  paddingRight: `${vaRightInsetPx}px`,
                }
              : undefined
          }
          className="w-full bg-[#1A1A1A] text-white px-4 py-5 md:px-0 md:pt-24 md:pb-8 flex flex-col gap-3.5 md:gap-5 overflow-x-clip"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
            <h2
              style={{
                letterSpacing: '-0.05em',
              }}
              className="font-sans text-xl sm:text-4xl font-black text-white leading-none normal-case"
            >
              LATEST DEMOs
            </h2>
          </div>

          <div className="w-full bg-[#141414] overflow-hidden">
            <iframe
              width="100%"
              scrolling="no"
              frameBorder="no"
              allow="autoplay; encrypted-media"
              src={SOUNDCLOUD_DEMOS_EMBED_SRC}
              data-release-id={SOUNDCLOUD_DEMOS_ID}
              title="SoundCloud player — LATEST DEMOs"
              className="w-full h-[350px] sm:h-[464px] md:h-[476px] border-0 bg-transparent block invert-[0.91] hue-rotate-180 contrast-[1.06] brightness-[0.95]"
            />
          </div>

          <div className="flex items-center justify-between gap-4 font-sans text-[11px] sm:text-xs md:text-sm text-white/90 leading-[1.5] font-normal">
            <p>Deep Dub / Techno / Bass / Leftfield</p>
            <a
              href={SOUNDCLOUD_DEMOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors shrink-0 text-[11px] text-white/60 leading-[1.4]"
            >
              View in SoundCloud
            </a>
          </div>
        </div>
      </section>

      {/* 3. Sezione Singles su grigio scuro #1A1A1A */}
      <section
        ref={singlesSectionRef}
        aria-label="Singles"
        className="w-full md:w-screen md:relative md:left-1/2 md:right-1/2 md:-ml-[50vw] md:-mr-[50vw] mt-1.5 md:mt-2 mb-1.5 md:mb-2 overflow-x-clip"
      >
        <div className="relative">
          <div
            aria-hidden="true"
            style={
              isDesktop && singlesBoxWidthPx !== null
                ? { width: `${singlesBoxWidthPx}px` }
                : undefined
            }
            className="bg-[#1A1A1A] pointer-events-none absolute top-0 bottom-0 left-0 right-0 md:left-auto z-0"
          />

          <div className="relative z-10 px-4 md:px-0 pt-5 pb-3 md:pt-24 md:pb-4">
            <div
              style={isDesktop ? { paddingLeft: `${singlesLabelLeftPx}px` } : undefined}
              className="mb-3.5 md:mb-5"
            >
              <div
                style={
                  isDesktop
                    ? { width: `calc(100vw - ${singlesLabelLeftPx}px)` }
                    : undefined
                }
                className="w-full bg-black text-white pl-3 pr-0 py-0.5 flex items-center"
              >
                <h2
                  style={{
                    letterSpacing: '-0.05em',
                  }}
                  className="font-sans text-xl sm:text-5xl font-black text-white leading-none normal-case shrink-0 pr-4 sm:pr-6"
                >
                  Singles
                </h2>
                <span
                  aria-hidden="true"
                  className="h-[4px] sm:h-[6px] bg-white flex-1 translate-y-[1px]"
                />
              </div>
            </div>

            <div className="w-full max-w-[1620px] mx-auto md:px-4">
              {rows.map((row, rowIndex) => (
                <div
                  key={`row-${rowIndex + 1}`}
                  className="py-3 md:py-2.5 grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-5 lg:gap-6 items-start"
                >
                  {row.map((release, colIndex) => {
                    const heightPx = isDesktop
                      ? release.embedHeight ?? COMPACT_HEIGHT
                      : MOBILE_SINGLE_HEIGHT;
                    const maxWidthPx = release.embedMaxWidth;
                    const isNebulae = rowIndex === 0 && colIndex === 0;
                    const isAsemic = rowIndex === 0 && release.id === 'asemic-dust';
                    const isGeosmin = rowIndex === 0 && release.id === 'geosmin';

                    return (
                      <article
                        key={release.id}
                        ref={(el) => {
                          if (isNebulae) nebulaeCardRef.current = el;
                          if (isAsemic) asemicCardRef.current = el;
                          if (isGeosmin) geosminCardRef.current = el;
                        }}
                        onMouseDown={() => setSelectedId(release.id)}
                        className="min-w-0"
                      >
                        {release.bandcampEmbedSrc && (
                          <div className="pt-0 w-full overflow-hidden">
                            <iframe
                              src={release.bandcampEmbedSrc}
                              data-release-id={release.id}
                              title={`Bandcamp player — ${release.title}`}
                              style={{
                                height: `${heightPx}px`,
                                ...(maxWidthPx ? { maxWidth: `${maxWidthPx}px` } : {}),
                              }}
                              className="w-full border-0 bg-transparent block"
                              seamless
                            />
                          </div>
                        )}

                        {release.tag && (
                          <p className="mt-1.5 md:mt-0 font-sans text-[10px] sm:text-xs md:text-sm text-white/90 leading-[1.35] md:leading-[1.5] font-normal">
                            {release.tag}
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}