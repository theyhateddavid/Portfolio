import { useEffect, useRef, useState } from 'react';

interface LiveSetItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  title?: string;
  handle?: string;
  location?: string;
  locationInlineWithDate?: boolean;
  date?: string;
  year?: string;
  naturalAspect?: boolean;
  filterClass?: string;
  topNudgePx?: number;
  zoomScale?: number;
}

const RADIO_RAHEEM_EPISODE_URL =
  'https://www.radioraheem.it/spettri-del-dub/spettri-del-dub-w-dddd00000/';

const MIXCLOUD_SHOW_URL =
  'https://www.mixcloud.com/radioraheem_milano/spettri-del-dub-w-dddd00000-11-04-2026/?utm_source=www.radioraheem.it&utm_medium=widget&utm_content=player';

const MIXCLOUD_SHOW_EMBED_SRC =
  'https://player-widget.mixcloud.com/widget/iframe/?26=1&hide_cover=1&hide_artwork=1&light=1&feed=%2Fradioraheem_milano%2Fspettri-del-dub-w-dddd00000-11-04-2026%2F&utm_medium=share&utm_source=embed&utm_content=show&utm_term=OWEwMDUxYzZfYjY0Yl80NjRkXzlmNzRfNTcyMDBhYmUyY2I0';

const WHITE_BOX_HEIGHT_PX = 512;
const GRAY_PHOTO_HEIGHT_PX = 371;
const WHITE_TOP_BORDER_NUDGE_PX = 0;
const GRAY_PLAYER_TOP_NUDGE_PX = 0;
const RADIO_TITLE_GAP_PX = 12;
const PLAYER_RIGHT_NUDGE_PX = 28;
const JAMAICA_TOP_NUDGE_PX = -22;
const JAMAICA_ZOOM_SCALE = 1.07;

const radioShows = [
  {
    title: "Spettri Del Dub w/ 'dddd00000'",
    subtitle: 'RADIO SHOW',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/Hc5kDkNT7u4?si=lHB82P9nOTytV3jP',
    mixcloudUrl: MIXCLOUD_SHOW_URL,
    mixcloudEmbedSrc: MIXCLOUD_SHOW_EMBED_SRC,
    poster: '/images/SpettriFrame.png',
    year: '2026',
  },
];

const teleClubItems: LiveSetItem[] = [
  {
    id: 'live-img-teleclub',
    type: 'image',
    src: '/images/TeleClub.jpg',
    date: '14 August 2026',
    handle: 'Jamaica',
    location: 'Taranto',
    locationInlineWithDate: true,
    naturalAspect: true,
  },
  {
    id: 'live-img-jamaica',
    type: 'image',
    src: '/images/Jamaica.jpg',
    naturalAspect: true,
    filterClass: 'invert',
    topNudgePx: JAMAICA_TOP_NUDGE_PX,
    zoomScale: JAMAICA_ZOOM_SCALE,
  },
];

const h4xFlyerSlides: LiveSetItem[] = [
  {
    id: 'live-img-uv02',
    type: 'image',
    src: '/images/UV02.jpg',
  },
  {
    id: 'live-img-uv01',
    type: 'image',
    src: '/images/UV01.jpg',
  },
];

const h4xVideoItems: LiveSetItem[] = [
  {
    id: 'live-vid-h4x02',
    type: 'video',
    src: '/videos/H4X02.mov',
  },
  {
    id: 'live-vid-h4x01',
    type: 'video',
    src: '/videos/H4X01.mov',
  },
];

function buildCleanYoutubeSrc(baseUrl: string): string {
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&autoplay=1&mute=1`;
}

export default function Portfolio() {
  const liveVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const grayThumbRef = useRef<HTMLDivElement | null>(null);
  const grayIframeRef = useRef<HTMLIFrameElement | null>(null);
  const whiteColRef = useRef<HTMLDivElement | null>(null);
  const whiteShiftWrapperRef = useRef<HTMLDivElement | null>(null);
  const whiteBoxAnchorRef = useRef<HTMLDivElement | null>(null);
  const whiteBoxRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<HTMLDivElement | null>(null);
  const h4xRightColRef = useRef<HTMLDivElement | null>(null);

  const [isLargeDesktop, setIsLargeDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [playingYoutubeKey, setPlayingYoutubeKey] = useState<string | null>(null);
  const [whiteBoxWidthPx, setWhiteBoxWidthPx] = useState<number | null>(null);
  const [whiteBoxHeightPx, setWhiteBoxHeightPx] = useState<number>(WHITE_BOX_HEIGHT_PX);
  const [whiteBottomFillHeightPx, setWhiteBottomFillHeightPx] = useState<number>(0);
  const [whiteTopOffset, setWhiteTopOffset] = useState<number>(0);
  const [whiteShiftLeftPx, setWhiteShiftLeftPx] = useState<number>(0);
  const [playerWidthPx, setPlayerWidthPx] = useState<number>(520);
  const [playerLeftOffsetPx, setPlayerLeftOffsetPx] = useState<number>(0);
  const [radioTopOffsetPx, setRadioTopOffsetPx] = useState<number>(RADIO_TITLE_GAP_PX);
  const [flyerSlideIndex, setFlyerSlideIndex] = useState<number>(0);
  const [carouselHeightPx, setCarouselHeightPx] = useState<number | null>(null);

  useEffect(() => {
    const syncLayoutMetrics = () => {
      const desktop = window.innerWidth >= 1024;
      setIsLargeDesktop(desktop);

      if (!desktop) {
        setWhiteShiftLeftPx(0);
        setWhiteTopOffset(0);
        setWhiteBoxWidthPx(null);
        setWhiteBottomFillHeightPx(0);
        setPlayerLeftOffsetPx(0);
        setRadioTopOffsetPx(RADIO_TITLE_GAP_PX);
        return;
      }

      const grayEl = grayThumbRef.current;
      const whiteColEl = whiteColRef.current;
      const shiftWrapperEl = whiteShiftWrapperRef.current;
      const whiteBoxEl = whiteBoxRef.current;

      let shiftLeft = 0;
      if (grayEl && whiteColEl) {
        const grayRect = grayEl.getBoundingClientRect();
        const colRect = whiteColEl.getBoundingClientRect();
        shiftLeft = Math.max(0, Math.round(colRect.left - grayRect.left));
      }
      setWhiteShiftLeftPx(shiftLeft);

      const baseLeft =
        whiteColEl?.getBoundingClientRect().left ??
        shiftWrapperEl?.getBoundingClientRect().left ??
        600;
      const effectiveLeft = baseLeft - shiftLeft;

      if (grayEl && whiteColEl) {
        const grayRect = grayEl.getBoundingClientRect();
        const colRect = whiteColEl.getBoundingClientRect();
        const computedWhiteTop = Math.max(
          0,
          Math.round(grayRect.top - colRect.top - WHITE_TOP_BORDER_NUDGE_PX)
        );
        setWhiteTopOffset(computedWhiteTop);
      }

      const headerLinks = Array.from(
        document.querySelectorAll('header a, header button, nav a, nav button')
      );
      const aboutEl = headerLinks.find(
        (el) => (el.textContent ?? '').trim().toLowerCase() === 'about'
      );

      let rightEdgeTarget = window.innerWidth;
      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        if (aboutRect.width > 0) {
          rightEdgeTarget = aboutRect.right;
        }
      }

      const targetWidth = Math.max(260, Math.round(rightEdgeTarget - effectiveLeft));
      setWhiteBoxWidthPx(targetWidth);

      let nextBoxHeight = WHITE_BOX_HEIGHT_PX;
      if (grayEl && whiteBoxEl) {
        const grayRect = grayEl.getBoundingClientRect();
        const whiteBoxRect = whiteBoxEl.getBoundingClientRect();
        const grayPhotoBottomY = grayRect.top + GRAY_PHOTO_HEIGHT_PX;
        nextBoxHeight = Math.max(120, Math.round(grayPhotoBottomY - whiteBoxRect.top));
      }
      setWhiteBoxHeightPx(nextBoxHeight);

      if (grayEl && whiteBoxEl) {
        const grayRect = grayEl.getBoundingClientRect();
        const whiteBoxRect = whiteBoxEl.getBoundingClientRect();
        const grayBottomY = grayRect.top + GRAY_PHOTO_HEIGHT_PX;
        setWhiteBottomFillHeightPx(Math.max(0, Math.round(grayBottomY - whiteBoxRect.bottom)));
      }

      const grayRight = grayEl ? grayEl.getBoundingClientRect().right : effectiveLeft;
      const whiteBandStart = Math.max(0, Math.round(grayRight - effectiveLeft));
      const whiteBandWidth = Math.max(240, targetWidth - whiteBandStart);

      const maxHeightBasedWidth = Math.round(((nextBoxHeight - 48) * 16) / 9);
      const usableWidth = Math.max(220, whiteBandWidth - 48 - PLAYER_RIGHT_NUDGE_PX);
      const nextPlayerWidth = Math.min(maxHeightBasedWidth, usableWidth);
      setPlayerWidthPx(nextPlayerWidth);

      const centeredWithinBand =
        whiteBandStart + Math.max(0, Math.round((whiteBandWidth - nextPlayerWidth) / 2));
      setPlayerLeftOffsetPx(
        Math.min(
          Math.max(0, targetWidth - nextPlayerWidth - 16),
          centeredWithinBand + PLAYER_RIGHT_NUDGE_PX
        )
      );

      setRadioTopOffsetPx(RADIO_TITLE_GAP_PX + GRAY_PLAYER_TOP_NUDGE_PX);
    };

    syncLayoutMetrics();
    window.addEventListener('resize', syncLayoutMetrics);

    return () => {
      window.removeEventListener('resize', syncLayoutMetrics);
    };
  }, []);

  useEffect(() => {
    const rightCol = h4xRightColRef.current;
    if (!rightCol) return;

    const updateCarouselHeight = () => {
      if (window.innerWidth < 1024) {
        setCarouselHeightPx(null);
        return;
      }
      const h = Math.round(rightCol.getBoundingClientRect().height);
      if (h > 0) {
        setCarouselHeightPx(h);
      }
    };

    updateCarouselHeight();

    const observer = new ResizeObserver(updateCarouselHeight);
    observer.observe(rightCol);
    window.addEventListener('resize', updateCarouselHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateCarouselHeight);
    };
  }, []);

  const handleLiveVideoEnter = (id: string) => {
    const video = liveVideoRefs.current[id];
    if (video) {
      video.muted = false;
      video.volume = 1.0;
      video.play().catch(() => {});
    }
  };

  const handleLiveVideoLeave = (id: string) => {
    const video = liveVideoRefs.current[id];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const handleNextFlyer = () => {
    setFlyerSlideIndex((prev) => (prev + 1) % h4xFlyerSlides.length);
  };

  const handlePrevFlyer = () => {
    setFlyerSlideIndex(
      (prev) => (prev - 1 + h4xFlyerSlides.length) % h4xFlyerSlides.length
    );
  };

  const renderLiveItem = (item: LiveSetItem) => {
    const hasCaption = Boolean(
      item.title || item.date || item.handle || item.location || item.year
    );
    const inlineLocation = Boolean(item.locationInlineWithDate && item.location);

    return (
      <article
        key={item.id}
        style={
          isLargeDesktop && item.topNudgePx
            ? { transform: `translateY(${item.topNudgePx}px)` }
            : undefined
        }
        className="group flex flex-col"
      >
        <div
          className={`relative w-full overflow-hidden bg-neutral-950 ${
            item.naturalAspect ? '' : 'aspect-[16/10]'
          } ${hasCaption ? 'mb-2 lg:mb-3' : ''}`}
          onMouseEnter={
            item.type === 'video' ? () => handleLiveVideoEnter(item.id) : undefined
          }
          onMouseLeave={
            item.type === 'video' ? () => handleLiveVideoLeave(item.id) : undefined
          }
        >
          {item.type === 'video' ? (
            <>
              <video
                ref={(el) => {
                  liveVideoRefs.current[item.id] = el;
                }}
                src={item.src}
                poster={item.poster}
                playsInline
                preload="metadata"
                disablePictureInPicture
                controlsList="nodownload noplaybackrate nofullscreen"
                className="w-full h-full object-cover cursor-pointer"
              />
              <div className="absolute inset-0 pointer-events-none" />
            </>
          ) : (
            <img
              src={item.src}
              alt={item.title ?? item.handle ?? 'Live set media'}
              style={
                isLargeDesktop && item.zoomScale
                  ? {
                      transform: `scale(${item.zoomScale})`,
                      transformOrigin: 'top center',
                    }
                  : undefined
              }
              className={`${
                item.naturalAspect ? 'w-full h-auto block' : 'w-full h-full object-cover'
              } ${item.filterClass ?? ''}`}
            />
          )}
        </div>

        {hasCaption && (
          <div
            className={`${
              inlineLocation ? 'w-full' : 'w-fit'
            } space-y-0.5 mt-auto font-sans text-xs sm:text-sm lg:text-[15px] tracking-[0.04em] lg:tracking-[0.06em]`}
          >
            {item.title && (
              <h3 className="font-sans text-base sm:text-xl font-600 text-ink-50 group-hover:text-white transition-colors duration-700 tracking-editorial leading-tight">
                {item.title}
              </h3>
            )}
            {inlineLocation ? (
              <div className="flex items-baseline justify-between gap-4 lg:gap-6">
                {item.date ? <p className="text-ink-400">{item.date}</p> : <span />}
                <p className="shrink-0 text-ink-400">{item.location}</p>
              </div>
            ) : (
              item.date && <p className="text-ink-400">{item.date}</p>
            )}
            {item.handle && (
              <p className="font-bold text-ink-100 not-italic">@{item.handle}</p>
            )}
            {!inlineLocation && item.location && (
              <p className="text-ink-400">{item.location}</p>
            )}
            {item.year && !item.date && <p className="text-ink-400">{item.year}</p>}
          </div>
        )}
      </article>
    );
  };

  const activeFlyerItem = h4xFlyerSlides[flyerSlideIndex];

  return (
    <div className="space-y-8 lg:space-y-12">
      {/* Prima sezione della pagina Artist: Radio Shows */}
      <section className="space-y-5 lg:space-y-8">
        <div className="space-y-4 lg:space-y-6 pt-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-start text-left">
            {/* Sinistra: titolo Radio Shows + blocco Radio Raheem */}
            <div ref={leftColRef} className="relative z-10 w-full lg:col-span-7">
              <h2
                style={{ wordSpacing: '0.28em' }}
                className="!normal-case font-sans text-lg sm:text-3xl lg:text-4xl font-black tracking-[-0.07em] lg:tracking-[-0.11em] text-ink-50"
              >
                Radio Shows
              </h2>

              <div className="w-full max-w-none lg:max-w-[680px]">
                <div
                  ref={grayThumbRef}
                  style={{
                    marginTop: `${radioTopOffsetPx}px`,
                    overflow: 'hidden',
                  }}
                  className="relative w-[calc(100vw-2rem)] sm:w-[calc(100vw-3rem)] lg:w-full h-[460px] sm:h-[620px] lg:h-[718px] overflow-hidden bg-black"
                >
                  <iframe
                    ref={grayIframeRef}
                    src={RADIO_RAHEEM_EPISODE_URL}
                    title="Radio Raheem — Spettri del dub w/ dddd00000"
                    scrolling="no"
                    style={
                      isLargeDesktop
                        ? {
                            width: '125%',
                            height: '1175px',
                            border: 0,
                            overflow: 'hidden',
                            transform: 'scale(0.8) translateY(-210px)',
                            transformOrigin: 'top left',
                          }
                        : {
                            width: '175%',
                            height: '1500px',
                            border: 0,
                            overflow: 'hidden',
                            transform: 'scale(0.57) translateY(-340px)',
                            transformOrigin: 'top left',
                          }
                    }
                    className="border-0 block overflow-hidden"
                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />

                  {/* Fascia nera in basso per coprire il pulsante "Tutti gli episodi" */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 lg:h-5 bg-black z-20"
                  />
                </div>

                {/* Linea bianca centrata tra la fine del blocco e il titolo DJ Set (solo desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block mt-5 mb-14 w-full h-[2px] rounded-full bg-white"
                />
              </div>
            </div>

            {/* Destra: riquadro bianco esteso a sinistra sotto Radio Raheem + player YT e link MIXCLOUD */}
            <div
              ref={whiteColRef}
              style={
                isLargeDesktop
                  ? {
                      marginTop: `${whiteTopOffset}px`,
                    }
                  : undefined
              }
              className="z-0 col-span-12 lg:col-span-5 relative"
            >
              <div
                ref={whiteShiftWrapperRef}
                style={
                  isLargeDesktop && whiteShiftLeftPx
                    ? { transform: `translateX(-${whiteShiftLeftPx}px)` }
                    : undefined
                }
                className="w-full"
              >
                <div ref={whiteBoxAnchorRef} className="w-full">
                  {radioShows.map((show, idx) => {
                    const cardKey = `radio-${idx}`;
                    const isYoutubePlaying = playingYoutubeKey === cardKey;

                    return (
                      <article key={cardKey} className="group">
                        <div
                          ref={whiteBoxRef}
                          style={
                            isLargeDesktop
                              ? {
                                  ...(whiteBoxWidthPx ? { width: `${whiteBoxWidthPx}px` } : {}),
                                  height: `${whiteBoxHeightPx}px`,
                                }
                              : undefined
                          }
                          className="relative w-full bg-white p-3.5 sm:p-6 lg:p-0 cursor-pointer"
                          onMouseEnter={() => setPlayingYoutubeKey(cardKey)}
                          onMouseLeave={() => setPlayingYoutubeKey(null)}
                        >
                          <div
                            ref={ytPlayerRef}
                            style={
                              isLargeDesktop
                                ? {
                                    width: `${playerWidthPx}px`,
                                    left: `${playerLeftOffsetPx}px`,
                                  }
                                : undefined
                            }
                            className="w-full lg:absolute lg:top-1/2 lg:-translate-y-1/2 aspect-video overflow-hidden bg-black"
                          >
                            {show.youtubeEmbedUrl && isYoutubePlaying ? (
                              <iframe
                                src={buildCleanYoutubeSrc(show.youtubeEmbedUrl)}
                                title={`YouTube video player — ${show.title}`}
                                className="w-full h-full border-0 block"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPlayingYoutubeKey(cardKey)}
                                className="w-full h-full relative block cursor-pointer"
                                aria-label={`Riproduci ${show.title}`}
                              >
                                {show.poster && (
                                  <img
                                    src={show.poster}
                                    alt={show.title}
                                    className="w-full h-full object-cover"
                                  />
                                )}
                              </button>
                            )}
                          </div>
                        </div>

                        {isLargeDesktop && whiteBottomFillHeightPx > 0 && (
                          <div
                            aria-hidden="true"
                            style={{
                              ...(whiteBoxWidthPx ? { width: `${whiteBoxWidthPx}px` } : {}),
                              height: `${whiteBottomFillHeightPx}px`,
                            }}
                            className="bg-white"
                          />
                        )}

                        <div
                          style={
                            isLargeDesktop
                              ? {
                                  width: `${playerWidthPx}px`,
                                  marginLeft: `${playerLeftOffsetPx}px`,
                                }
                              : undefined
                          }
                          className="w-full relative z-10 mt-2 lg:mt-2.5 flex justify-end"
                        >
                          <a
                            href={show.mixcloudUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Apri ${show.title} su Mixcloud`}
                            className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:text-ink-400 transition-colors duration-300"
                          >
                            MIXCLOUD
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spazio / separatore invisibile tra la sezione Radio Shows e DJ Set */}
      <div aria-hidden="true" className="h-3 lg:h-12" />

      {/* Evento H4X spostato dopo Radio Shows */}
      <div className="space-y-5 lg:space-y-8 pt-1 lg:pt-6 text-left">
        <div className="max-w-2xl space-y-2 lg:space-y-3 font-sans text-xs sm:text-[15px] lg:text-base font-300 text-ink-300 leading-relaxed">
          <h3
            style={{ wordSpacing: '0.28em' }}
            className="!normal-case font-sans text-lg sm:text-3xl lg:text-4xl font-black tracking-[-0.07em] lg:tracking-[-0.11em] text-ink-50 leading-tight"
          >
            DJ Set — 'A TEMPORARY ATTRACTION'
          </h3>
          <div className="space-y-0.5 text-xs sm:text-sm lg:text-[15px] text-ink-300 tracking-editorial">
            <p>
              Installation by{' '}
              <strong className="font-bold text-ink-100">@echoingspaces</strong> (
              <strong className="font-bold text-ink-100">@auroraerica_</strong> )
            </p>
            <p>
              Artwork by <strong className="font-bold text-ink-100">@h4x.global</strong> /{' '}
              <strong className="font-bold text-ink-100">@vittoriovaligi</strong>
            </p>
          </div>
          <div className="space-y-0.5 text-xs sm:text-sm lg:text-[15px] tracking-[0.04em] lg:tracking-[0.06em] text-ink-400">
            <p>28–29 November 2026</p>
            <p className="font-bold text-ink-100">@h4x.global</p>
            <p>Milan</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start">
          {/* Carosello minimal allineato all'altezza dei due video impilati a destra */}
          <div className="lg:col-span-8">
            <article className="group flex flex-col">
              <div
                style={
                  isLargeDesktop && carouselHeightPx
                    ? { height: `${carouselHeightPx}px` }
                    : undefined
                }
                className="relative w-full aspect-[4/3] lg:aspect-auto overflow-hidden bg-neutral-950"
              >
                <img
                  src={activeFlyerItem.src}
                  alt="DJ Set flyer"
                  className="w-full h-full object-cover block"
                />

                {flyerSlideIndex > 0 && (
                  <button
                    type="button"
                    onClick={handlePrevFlyer}
                    aria-label="Foto precedente"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors duration-300 p-1.5 cursor-pointer"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNextFlyer}
                  aria-label="Foto successiva"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors duration-300 p-1.5 cursor-pointer"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </article>
          </div>

          {/* Due video del DJ set incolonnati uno sopra l'altro sulla destra */}
          <div ref={h4xRightColRef} className="lg:col-span-4 flex flex-col gap-3.5 lg:gap-6">
            {h4xVideoItems.map(renderLiveItem)}
          </div>
        </div>

        {/* Linea bianca di separazione allineata alla colonna sinistra (max-w-[680px]) con ampio gap nero sotto */}
        <div className="w-full max-w-[680px]">
          <div
            aria-hidden="true"
            className="mt-6 lg:mt-14 mb-10 lg:mb-28 w-full h-[1.5px] lg:h-[2px] rounded-full bg-white"
          />
        </div>
      </div>

      {/* Sezione Live Set */}
      <section className="space-y-5 lg:space-y-10 pt-2 lg:pt-12">
        <div className="max-w-4xl space-y-3.5 lg:space-y-6">
          <h2
            style={{ wordSpacing: '0.28em' }}
            className="!normal-case font-sans text-lg sm:text-3xl lg:text-4xl font-black tracking-[-0.07em] lg:tracking-[-0.11em] text-ink-50"
          >
            Live Set
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8 items-start">
            {teleClubItems.map(renderLiveItem)}
          </div>
        </div>
      </section>
    </div>
  );
}