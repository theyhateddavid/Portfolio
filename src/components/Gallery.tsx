import { useMemo, useState } from 'react';

export type GallerySectionId = 'visual-identity' | 'studio' | 'spaces';
export type VisualIdentitySubId =
  | 'texture'
  | 'digital'
  | 'outdoor-space'
  | 'personal-graphics';

export type PhotoTransformMode = 'flip';

export interface GalleryItem {
  id: string;
  src: string;
  section: GallerySectionId;
  /** Sotto-moodboard storico ('1' | '2' | '3') */
  board?: '1' | '2' | '3';
  /** Sottocategoria di Visual Identity */
  viSub?: VisualIdentitySubId;
  alt: string;
  /** Rotazione opzionale a 180° ('flip') */
  t?: PhotoTransformMode;
  /** Ritocco opzionale solo se vuoi forzare classe di una foto */
  s?: string;
  /** Didascalia opzionale */
  c?: string;
}

const VISUAL_IDENTITY_SUBITEMS: { id: VisualIdentitySubId; label: string }[] = [
  { id: 'texture', label: 'Texture' },
  { id: 'digital', label: 'Digital' },
  { id: 'outdoor-space', label: 'Outdoor Space' },
  { id: 'personal-graphics', label: 'Personal Graphics' },
];

// Ordine preservato esattamente per mantenere la composizione a colonne visibile
const galleryItems: GalleryItem[] = [
  // VISUAL IDENTITY
  { id: 'vi-01', src: '/images/gallery/fields/Field_01.jpeg', section: 'visual-identity', board: '1', viSub: 'texture', alt: 'Field recording mic' },
  { id: 'vi-02', src: '/images/gallery/fields/Field04.jpg', section: 'visual-identity', board: '1', viSub: 'texture', alt: 'Street walk recording' },
  { id: 'vi-03', src: '/images/gallery/fields/Field03.jpg', section: 'visual-identity', board: '1', viSub: 'texture', alt: 'Chair and gear corner' },
  { id: 'vi-04', src: '/images/gallery/textures/Texture23.jpeg', section: 'visual-identity', board: '1', viSub: 'texture', alt: 'Texture23.jpeg' },
  { id: 'vi-05', src: '/images/gallery/studio/Studio08.jpg', section: 'visual-identity', board: '1', viSub: 'texture', alt: 'Percussion and cables on rug' },
  { id: 'vi-06', src: '/images/gallery/textures/Texture05.jpg', section: 'visual-identity', board: '1', viSub: 'texture', alt: 'Texture05.jpg' },
  { id: 'vi-07', src: '/images/gallery/textures/Texture01.jpeg', section: 'visual-identity', board: '1', viSub: 'texture', alt: 'Texture01.jpeg' },
  { id: 'vi-08', src: '/images/gallery/textures/Texture26.jpg', section: 'visual-identity', board: '1', viSub: 'texture', alt: 'Texture26.jpg' },
  { id: 'vi-09', src: '/images/gallery/textures/Texture18.jpg', section: 'visual-identity', board: '1', viSub: 'digital', alt: 'Texture18.jpg' },
  { id: 'vi-10', src: '/images/gallery/textures/Texture12.jpg', section: 'visual-identity', board: '1', viSub: 'digital', alt: 'Texture12.jpg' },
  { id: 'vi-11', src: '/images/gallery/textures/Texture06.jpg', section: 'visual-identity', board: '1', viSub: 'digital', alt: 'Texture06.jpg' },
  { id: 'vi-12', src: '/images/gallery/textures/Texture05.jpeg', section: 'visual-identity', board: '1', viSub: 'digital', alt: 'Texture05.jpeg' },
  { id: 'vi-13', src: '/images/gallery/textures/Texture16.jpg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture16.jpg' },
  { id: 'vi-14', src: '/images/gallery/textures/Texture11.jpg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture11.jpg', t: 'flip' },
  { id: 'vi-15', src: '/images/gallery/textures/Texture15.jpg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture15.jpg', t: 'flip' },
  { id: 'vi-16', src: '/images/gallery/textures/Texture14.jpg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture14.jpg' },
  { id: 'vi-17', src: '/images/gallery/textures/Texture18.jpg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture18.jpg' },
  { id: 'vi-18', src: '/images/gallery/textures/Texture24.jpeg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture24.jpeg', t: 'flip' },
  { id: 'vi-19', src: '/images/gallery/textures/Texture07.jpg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture07.jpg' },
  { id: 'vi-20', src: '/images/gallery/textures/xxx.DNG', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'xxx.DNG' },
  { id: 'vi-21', src: '/images/gallery/textures/Texture17.jpg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture17.jpg' },
  { id: 'vi-22', src: '/images/gallery/textures/Texture20.jpeg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture20.jpeg', t: 'flip' },
  { id: 'vi-23', src: '/images/gallery/textures/Texture19.jpeg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture19.jpeg' },
  { id: 'vi-24', src: '/images/gallery/textures/Texture21.jpg', section: 'visual-identity', board: '2', viSub: 'outdoor-space', alt: 'Texture21.jpg' },
  { id: 'vi-25', src: '/images/gallery/textures/Texture22.jpg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture22.jpg' },
  { id: 'vi-26', src: '/images/gallery/textures/Texture06.jpeg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture06.jpeg' },
  { id: 'vi-27', src: '/images/gallery/textures/Texture19.jpeg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture19.jpeg' },
  { id: 'vi-28', src: '/images/gallery/textures/Texture25.jpeg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture25.jpeg' },
  { id: 'vi-29', src: '/images/gallery/textures/Texture04.jpeg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture04.jpeg', t: 'flip' },
  { id: 'vi-30', src: '/images/gallery/textures/Texture03.jpeg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture03.jpeg' },
  { id: 'vi-31', src: '/images/gallery/textures/Texture02.jpg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture02.jpg' },
  { id: 'vi-32', src: '/images/gallery/textures/Texture03.jpg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture03.jpg' },
  { id: 'vi-33', src: '/images/gallery/textures/Texture02.jpeg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture02.jpeg' },
  { id: 'vi-34', src: '/images/gallery/textures/Texture08.jpg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture08.jpg', t: 'flip' },
  { id: 'vi-35', src: '/images/gallery/textures/Texture13.jpg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture13.jpg' },
  { id: 'vi-36', src: '/images/gallery/textures/Texture09.jpg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture09.jpg' },
  { id: 'vi-37', src: '/images/gallery/textures/Texture10.jpg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'Texture10.jpg' },
  { id: 'vi-38', src: '/images/gallery/textures/zz.jpg', section: 'visual-identity', board: '3', viSub: 'personal-graphics', alt: 'zz.jpg' },

  // STUDIO
  { id: 'st-01', src: '/images/gallery/studio/Studio22.jpg', section: 'studio', alt: 'White curtain and laptop setup' },
  { id: 'st-02', src: '/images/gallery/studio/Studio23.jpg', section: 'studio', alt: 'Vertical studio curtain view' },
  { id: 'st-03', src: '/images/gallery/studio/02Studio.jpg', section: 'studio', alt: 'MIDI keyboard and laptop on desk' },
  { id: 'st-04', src: '/images/gallery/studio/03Studio.jpg', section: 'studio', alt: 'Studio mic stand and rug' },
  { id: 'st-05', src: '/images/gallery/studio/04Studio.JPG', section: 'studio', alt: 'Studio monitors and controller' },
  { id: 'st-06', src: '/images/gallery/studio/Studio07.DNG', section: 'studio', alt: 'Studio warm light and hardware' },
  { id: 'st-07', src: '/images/gallery/studio/Studio44.DNG', section: 'studio', alt: 'Studio floor setup wide shot' },
  { id: 'st-08', src: '/images/gallery/studio/Studio45.DNG', section: 'studio', alt: 'Studio floor setup second angle' },
  { id: 'st-09', src: '/images/gallery/textures/Texture05.jpeg', section: 'studio', alt: 'Screen texture detail' },
  { id: 'st-10', src: '/images/gallery/studio/Studio01.JPG', section: 'studio', alt: 'Monochrome studio lamp and pad', t: 'flip' },
  { id: 'st-11', src: '/images/gallery/studio/Studio.jpeg', section: 'studio', alt: 'Guitar and gear on floor' },
  { id: 'st-12', src: '/images/gallery/studio/Studio06.jpg', section: 'studio', alt: 'Studio tapestry and synths' },
  { id: 'st-13', src: '/images/gallery/live/Live02.jpg', section: 'studio', alt: 'Live DJ console from above', t: 'flip' },
  { id: 'st-14', src: '/images/gallery/live/Live03.JPG', section: 'studio', alt: 'Live set portrait in dark light' },
  { id: 'st-15', src: '/images/gallery/live/Live04.jpg', section: 'studio', alt: 'Green visual projection live set' },
  { id: 'st-16', src: '/images/gallery/live/Live01.DNG', section: 'studio', alt: 'Live desk and controller setup' },

  // SPACES
  { id: 'sp-01', src: '/images/gallery/fields/Field02.jpg', section: 'spaces', alt: 'Indoor recording setup' },
  { id: 'sp-02', src: '/images/gallery/fields/Field01.jpg', section: 'spaces', alt: 'Field recording mic detail' },
  { id: 'sp-03', src: '/images/gallery/fields/Field05.jpg', section: 'spaces', alt: 'Street market objects' },
  { id: 'sp-04', src: '/images/gallery/outdoor/Outdoor.jpg', section: 'spaces', alt: 'Night horizon outdoor shot' },
  { id: 'sp-05', src: '/images/gallery/outdoor/IMG_4869.DNG', section: 'spaces', alt: 'Stone surface outdoor frame' },
  { id: 'sp-06', src: '/images/gallery/outdoor/Outdoor01.DNG', section: 'spaces', alt: 'Ice fracture outdoor frame' },
  { id: 'sp-07', src: '/images/gallery/outdoor/Outdoor02 (1).DNG', section: 'spaces', alt: 'Ice dark spot variation' },
  { id: 'sp-08', src: '/images/gallery/outdoor/Outdoor02.DNG', section: 'spaces', alt: 'Ice dark spot outdoor shot' },
  { id: 'sp-09', src: '/images/gallery/outdoor/Outdoor03.DNG', section: 'spaces', alt: 'Misty mountain slope' },
  { id: 'sp-10', src: '/images/gallery/outdoor/Outodoor01 (1).DNG', section: 'spaces', alt: 'Ice crack outdoor variation' },
];

function TreeStemConnector() {
  return (
    <span className="inline-flex items-center w-3 shrink-0 select-none" aria-hidden="true">
      <span className="w-2.5 h-px bg-neutral-300" />
    </span>
  );
}

function PhotoTile({ item, displayNumber }: { item: GalleryItem; displayNumber: number }) {
  const [broken, setBroken] = useState(false);

  if (broken) return null;

  const flipClass = item.t === 'flip' ? 'rotate-180' : '';
  const numLabel = String(displayNumber).padStart(2, '0');
  const computedAlt = `${numLabel} - ${item.alt}`;

  return (
    <figure
      data-index={numLabel}
      className={`break-inside-avoid mb-2 sm:mb-2.5 md:mb-3 ${item.s ?? ''}`}
    >
      <img
        src={item.src}
        alt={computedAlt}
        loading="lazy"
        onError={() => setBroken(true)}
        className={`w-full h-auto object-contain block select-none ${flipClass}`}
      />
      {item.c && (
        <figcaption className="mt-1 font-sans text-[11px] text-neutral-700">
          {item.c}
        </figcaption>
      )}
    </figure>
  );
}

export default function Gallery() {
  const [treeOpen, setTreeOpen] = useState(false);
  const [viExpanded, setViExpanded] = useState(true);

  const [pinnedSection, setPinnedSection] = useState<GallerySectionId>('visual-identity');
  const [pinnedViSub, setPinnedViSub] = useState<VisualIdentitySubId | null>(null);

  const [hoveredSection, setHoveredSection] = useState<GallerySectionId | null>(null);
  const [hoveredViSub, setHoveredViSub] = useState<VisualIdentitySubId | null>(null);

  const activeSection = hoveredSection ?? pinnedSection;
  const activeViSub =
    activeSection === 'visual-identity'
      ? (hoveredViSub ?? (hoveredSection ? null : pinnedViSub))
      : null;

  const itemsWithNumber = useMemo(() => {
    const sectionItems = galleryItems.filter((item) => item.section === activeSection);
    return sectionItems
      .map((item, idx) => ({ item, displayNumber: idx + 1 }))
      .filter(({ item }) => {
        if (activeSection === 'visual-identity' && activeViSub !== null) {
          return item.viSub === activeViSub;
        }
        return true;
      });
  }, [activeSection, activeViSub]);

  const resetToDefaultGallery = () => {
    setPinnedSection('visual-identity');
    setPinnedViSub(null);
    setHoveredSection(null);
    setHoveredViSub(null);
    setViExpanded(true);
    setTreeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWrapperLeave = () => {
    setTreeOpen(false);
    setHoveredSection(null);
    setHoveredViSub(null);
  };

  const handleHoverSection = (sec: GallerySectionId) => {
    setHoveredSection(sec);
    setHoveredViSub(null);
    if (sec === 'visual-identity') {
      setViExpanded(true);
    }
  };

  const handleClickSection = (sec: GallerySectionId) => {
    setPinnedSection(sec);
    setPinnedViSub(null);
    setHoveredSection(sec);
    setHoveredViSub(null);
    if (sec === 'visual-identity') {
      setViExpanded(true);
    }
  };

  const handleHoverViSub = (sub: VisualIdentitySubId) => {
    setHoveredSection('visual-identity');
    setHoveredViSub(sub);
    setViExpanded(true);
  };

  const handleClickViSub = (sub: VisualIdentitySubId) => {
    setPinnedSection('visual-identity');
    setPinnedViSub(sub);
    setHoveredSection('visual-identity');
    setHoveredViSub(sub);
    setViExpanded(true);
  };

  return (
    <div className="w-full max-w-none bg-white text-neutral-950">
      {/* Titolo radice "Gallery" (reset al default su click) + menù ad albero */}
      <div className="w-screen max-w-none relative left-1/2 -translate-x-1/2 pt-2 md:pt-4 px-6 sm:px-9 md:px-12">
        <div
          className="max-w-md"
          onMouseEnter={() => setTreeOpen(true)}
          onMouseLeave={handleWrapperLeave}
        >
          <button
            type="button"
            onClick={resetToDefaultGallery}
            aria-expanded={treeOpen}
            className="group mt-1 md:mt-2 inline-flex items-center gap-3 text-left !normal-case font-sans text-5xl md:text-7xl font-black tracking-[-0.11em] leading-none text-neutral-950 cursor-pointer select-none"
          >
            <span className="!normal-case">Gallery</span>
            <span
              className={`text-sm md:text-base font-normal tracking-normal leading-none text-neutral-300 group-hover:text-neutral-500 transition-transform duration-300 ease-out inline-block ${
                treeOpen ? 'rotate-0' : '-rotate-90'
              }`}
              aria-hidden="true"
            >
              ▾
            </span>
          </button>

          {/* Svelamento progressivo di altezza e scorrimento delle foto */}
          <div
            className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              treeOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
          >
            <div className="overflow-hidden">
              <nav
                aria-label="Gallery tree menu"
                className={`mt-6 ml-0.5 pl-2.5 border-l border-neutral-200 flex flex-col gap-2 font-sans leading-[1.7] select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  treeOpen
                    ? 'opacity-100 translate-y-0 pb-1'
                    : 'opacity-0 -translate-y-2 pb-0 pointer-events-none'
                }`}
              >
                {/* Sottogruppo 1: Visual Identity */}
                <div onMouseEnter={() => handleHoverSection('visual-identity')}>
                  <div className="flex items-center gap-1.5 text-base md:text-lg">
                    <TreeStemConnector />
                    <button
                      type="button"
                      onClick={() => setViExpanded((prev) => !prev)}
                      aria-label="Toggle Visual Identity subtree"
                      className="w-3 text-xs text-neutral-300 hover:text-neutral-500 cursor-pointer leading-none transition-transform duration-300"
                    >
                      {viExpanded ? '▾' : '▸'}
                    </button>
                    <button
                      type="button"
                      onMouseEnter={() => handleHoverSection('visual-identity')}
                      onClick={() => handleClickSection('visual-identity')}
                      className={`text-left tracking-[-0.01em] cursor-pointer transition-colors duration-300 ${
                        activeSection === 'visual-identity' && activeViSub === null
                          ? 'font-bold text-neutral-950'
                          : 'font-semibold text-neutral-950 hover:opacity-75'
                      }`}
                    >
                      Visual Identity
                    </button>
                  </div>

                  {/* Sottovoci di Visual Identity: leggermente più piccole (smaller) */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      viExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`mt-1 ml-3 pl-3 border-l border-neutral-200/90 flex flex-col gap-1 text-xs md:text-sm transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          viExpanded
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 -translate-y-1.5 pointer-events-none'
                        }`}
                      >
                        {VISUAL_IDENTITY_SUBITEMS.map((sub) => {
                          const isSelected = activeSection === 'visual-identity' && activeViSub === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onMouseEnter={() => handleHoverViSub(sub.id)}
                              onClick={() => handleClickViSub(sub.id)}
                              className={`text-left tracking-[-0.01em] cursor-pointer transition-colors duration-200 ${
                                isSelected
                                  ? 'font-medium text-neutral-950'
                                  : 'font-normal text-neutral-400 hover:text-neutral-950'
                              }`}
                            >
                              {sub.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sottogruppo 2: Studio (stessa dimensione delle voci principali) */}
                <button
                  type="button"
                  onMouseEnter={() => handleHoverSection('studio')}
                  onClick={() => handleClickSection('studio')}
                  className={`flex items-center gap-1.5 text-left text-base md:text-lg tracking-[-0.01em] cursor-pointer transition-colors duration-300 ${
                    activeSection === 'studio'
                      ? 'font-bold text-neutral-950'
                      : 'font-semibold text-neutral-950 hover:opacity-75'
                  }`}
                >
                  <TreeStemConnector />
                  <span>Studio</span>
                </button>

                {/* Sottogruppo 3: Spaces */}
                <button
                  type="button"
                  onMouseEnter={() => handleHoverSection('spaces')}
                  onClick={() => handleClickSection('spaces')}
                  className={`flex items-center gap-1.5 text-left text-base md:text-lg tracking-[-0.01em] cursor-pointer transition-colors duration-300 ${
                    activeSection === 'spaces'
                      ? 'font-bold text-neutral-950'
                      : 'font-semibold text-neutral-950 hover:opacity-75'
                  }`}
                >
                  <TreeStemConnector />
                  <span>Spaces</span>
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Layout a colonne con incastro stretto, margini simmetrici e proporzioni naturali */}
      <div className="w-screen max-w-none relative left-1/2 -translate-x-1/2 mt-8 md:mt-10 px-6 sm:px-9 md:px-12 pb-8">
        <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-2 sm:gap-2.5 md:gap-3">
          {itemsWithNumber.map(({ item, displayNumber }) => (
            <PhotoTile
              key={item.id}
              item={item}
              displayNumber={displayNumber}
            />
          ))}
        </div>
      </div>
    </div>
  );
}