import { useRef } from 'react';

interface ProfessionalProject {
  title: string;
  subtitle: string;
  video: string;
  year: string;
}

interface JunkyardMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  alt: string;
  colClass: string;
  offsetClass?: string;
  mediaClass?: string;
}

const INSTAGRAM_PROFILE_URL =
  'https://www.instagram.com/davsjunkyard?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==';

const projects: ProfessionalProject[] = [
  {
    title: 'Salomon S/LAB: In Motion',
    subtitle: 'SOUND RE-DESIGN & SCORING',
    video:
      'https://github.com/theyhateddavid/Portfolio/releases/download/v1.0.0-video/salomon.mp4',
    year: '2026',
  },
  {
    title: 'Ataraxia – Happiness',
    subtitle: 'SCORING',
    video:
      'https://github.com/theyhateddavid/Portfolio/releases/download/v1.0.0-video/ataraxia.mp4',
    year: '2025',
  },
  {
    title: 'Requiem From A Dream',
    subtitle: 'SCORING',
    video:
      'https://github.com/theyhateddavid/Portfolio/releases/download/v1.0.0-video/requiem.mp4',
    year: '2025',
  },
];

// 4 elementi incastrati con gap-3 uniforme: RDJ tagliato fino alla linea rossa e in basso a dx tirato su
const leftDarkJunkyardItems: JunkyardMediaItem[] = [
  {
    id: 'junk-6',
    type: 'image',
    src: '/images/junkyard/Junk6.jpg',
    alt: 'Junk6',
    colClass: 'col-span-1',
    offsetClass: 'mt-0',
    mediaClass: 'w-full h-52 sm:h-60 object-cover object-top block',
  },
  {
    id: 'junk-10',
    type: 'video',
    src: '/images/junkyard/Junk10.mp4',
    alt: 'Junk10',
    colClass: 'col-span-1',
    offsetClass: 'mt-0',
    mediaClass: 'w-full h-auto block transform-gpu',
  },
  {
    id: 'junk-9',
    type: 'image',
    src: '/images/junkyard/Junk9.jpg',
    alt: 'Junk9',
    colClass: 'col-span-1',
    offsetClass: 'mt-0',
    mediaClass: 'w-full h-auto block',
  },
  {
    id: 'junk-11',
    type: 'image',
    src: '/images/junkyard/Junk11.jpg',
    alt: 'Junk11',
    colClass: 'col-span-1',
    offsetClass: '-mt-8 sm:-mt-12',
    mediaClass: 'w-full h-auto block',
  },
];

// Parte superiore sul rettangolo bianco (si chiude all'altezza segnata in rosso)
const topWhiteJunkyardItems: JunkyardMediaItem[] = [
  {
    id: 'junk-3',
    type: 'image',
    src: '/images/junkyard/Junk3.jpg',
    alt: 'Junk3',
    colClass: 'sm:col-span-4',
    offsetClass: 'sm:mt-0',
  },
  {
    id: 'junk-4',
    type: 'image',
    src: '/images/junkyard/Junk4.jpg',
    alt: 'Junk4',
    colClass: 'sm:col-span-3',
    offsetClass: 'sm:mt-4',
  },
  {
    id: 'junk-8',
    type: 'image',
    src: '/images/junkyard/Junk8.jpg',
    alt: 'Junk8',
    colClass: 'sm:col-span-4',
    offsetClass: 'sm:mt-2',
  },
  {
    id: 'junk-1',
    type: 'image',
    src: '/images/junkyard/Junk1.jpg',
    alt: 'Junk1',
    colClass: 'sm:col-span-4',
    offsetClass: 'sm:mt-2',
  },
  {
    id: 'junk-2',
    type: 'image',
    src: '/images/junkyard/Junk2.jpg',
    alt: 'Junk2',
    colClass: 'sm:col-span-3',
    offsetClass: 'sm:mt-3',
  },
  {
    id: 'junk-7',
    type: 'image',
    src: '/images/junkyard/Junk7.jpg',
    alt: 'Junk7',
    colClass: 'sm:col-span-4',
    offsetClass: 'sm:mt-2',
  },
];

// Foto multicolor commentata per ora
// const bottomGreyJunkyardItems: JunkyardMediaItem[] = [
//   {
//     id: 'junk-5',
//     type: 'image',
//     src: '/images/junkyard/Junk5.jpg',
//     alt: 'Junk5',
//     colClass: 'sm:col-span-4',
//     offsetClass: 'sm:mt-0',
//   },
// ];

export default function Resume() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handleMouseEnter = (index: number) => {
    const video = videoRefs.current[index];
    if (video) {
      video.muted = false;
      video.volume = 1.0;
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = (index: number) => {
    const video = videoRefs.current[index];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <div className="space-y-14 md:space-y-16">
      <section className="space-y-8 pt-1 text-left">
        <h2
          style={{ wordSpacing: '0.28em' }}
          className="!normal-case font-sans text-3xl md:text-4xl font-black tracking-[-0.11em] text-ink-50"
        >
          Sound Design
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {projects.map((project, idx) => (
            <article key={`${project.title}-${idx}`} className="group cursor-pointer">
              <div
                className="relative w-full aspect-[16/10] mb-6 overflow-hidden bg-neutral-950 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={() => handleMouseLeave(idx)}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={project.video}
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  controlsList="nodownload noplaybackrate nofullscreen"
                  className="w-full h-full object-cover pointer-events-auto"
                />
                {/* Overlay per bloccare l'icona PiP di Chrome */}
                <div className="absolute inset-0 pointer-events-none" />
              </div>

              <div className="space-y-2">
                <h3 className="font-sans text-xl font-600 text-ink-50 group-hover:text-white transition-colors duration-700 tracking-editorial leading-tight">
                  {project.title}
                </h3>
                <div className="flex flex-col space-y-1 pt-1">
                  <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-ink-300">
                    {project.subtitle}
                  </p>
                  <span className="font-sans text-[11px] tracking-[0.15em] text-ink-400">
                    {project.year}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Linea di separazione bianca corta, allineata all'inizio del riquadro bianco */}
      <div className="pt-2 pb-4 md:pb-6" aria-hidden="true">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 flex items-center">
            <div className="w-full h-[1px] bg-white" />
          </div>
          <div className="hidden lg:block lg:col-span-8" />
        </div>
      </div>

      <section className="relative text-left pt-4 md:pt-6 pb-4 md:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Colonna sinistra su sfondo nero: RDJ tagliato all'altezza rossa, incastro con gap-3 uniforme */}
          <div className="lg:col-span-4 space-y-6 sm:space-y-7">
            <div className="space-y-8">
              <h2
                style={{ wordSpacing: '0.28em' }}
                className="!normal-case font-sans text-5xl md:text-6xl font-black tracking-[-0.11em] text-ink-50"
              >
                @davsjunkyard
              </h2>

              <p className="font-sans text-base md:text-lg leading-[1.7] text-ink-200 text-justify pr-5 sm:pr-7 mt-10 sm:mt-12">
                Digital independent publication. Dav's Junkyard is a multidisciplinary online fanzine regarding counterculture, modern culture and various other artistic frames, spacing from advertisment to music and fashion. Curated by Davide Nigro, dddd00000.
              </p>

              {/* Pulsante View More dopo il testo e prima dei 4 elementi */}
              <div className="pt-3 flex justify-start w-full">
                <a
                  href={INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-center bg-white text-neutral-950 font-sans text-sm font-medium px-10 sm:px-14 py-2.5 hover:bg-neutral-200 transition-colors duration-200"
                >
                  View More
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 items-start pt-2 sm:pt-3 pr-5 sm:pr-7 w-full">
              {leftDarkJunkyardItems.map((item) => (
                <figure
                  key={item.id}
                  className={`${item.colClass} ${item.offsetClass ?? ''} w-full overflow-hidden`}
                >
                  {item.type === 'video' ? (
                    <video
                      src={item.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className={item.mediaClass ?? 'w-full h-auto block transform-gpu'}
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      className={item.mediaClass ?? 'w-full h-auto block'}
                    />
                  )}
                </figure>
              ))}
            </div>
          </div>

          {/* Colonna destra: solo riquadro bianco superiore, riquadro grigio scuro commentato */}
          <div className="lg:col-span-8">
            <div className="relative text-neutral-950 pt-6 md:pt-8 pb-6 md:pb-8 pl-6 sm:pl-8 md:pl-10 pr-6 sm:pr-9 md:pr-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 bg-white z-0"
                style={{ width: 'calc(100% + 4rem)' }}
              />

              {/* Contenitore interno limitato a 11 colonne per rispettare il margine destro di Junk8 */}
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-11 gap-2 sm:gap-2.5 items-start">
                {topWhiteJunkyardItems.map((item) => (
                  <figure
                    key={item.id}
                    className={`${item.colClass} ${item.offsetClass ?? ''} overflow-hidden bg-white`}
                  >
                    {item.type === 'video' ? (
                      <video
                        src={item.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-auto block transform-gpu scale-[1.015]"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-auto block"
                      />
                    )}
                  </figure>
                ))}
              </div>
            </div>

            {/* Riquadro grigio scuro commentato per ora */}
            {/* <div className="relative py-5 md:py-6 pl-6 sm:pl-8 md:pl-10 pr-6 sm:pr-9 md:pr-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 bg-neutral-900 z-0"
                style={{ width: 'calc(100% + 4rem)' }}
              />

              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 items-start">
                {bottomGreyJunkyardItems.map((item) => (
                  <figure
                    key={item.id}
                    className={`${item.colClass} ${item.offsetClass ?? ''} overflow-hidden`}
                  >
                    {item.type === 'video' ? (
                      <video
                        src={item.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-auto block transform-gpu scale-[1.015]"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-auto block"
                      />
                    )}
                  </figure>
                ))}
              </div>
            </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}