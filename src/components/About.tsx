function navigate(href: string): void {
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

const skills = [
  'Scoring',
  'Foley Art',
  'Sound Design',
  'Field Recordings',
  'Live Performance',
  'Soundscape Composition',
  'Backline',
  'Setup',
  'Live Recording',
  'Live Mixing',
];

const softwareList = [
  'Ableton',
  'TouchDesigner',
  'NUENDO',
  'ProTools',
  'Reaper',
  'Logic Pro',
  'FL Studio',
];

export default function About() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-start min-h-full pb-16 lg:pb-24">
      {/* Colonna sinistra: intro breve + bio compatta + open for commissions + pulsante Contact Me */}
      <div className="lg:col-span-6 lg:pr-4 xl:pr-6 pb-4 lg:pb-6 flex flex-col justify-between">
        <div>
          {/* Riga grigio scuro commentata per eventuale ripristino futuro */}
          {/* <div className="max-w-3xl">
            <div className="h-[3px] w-3/4 bg-neutral-700" />
          </div> */}

          {/* Sottotitolo di sezione Profile */}
          <h2 className="mt-0 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
            Profile
          </h2>

          {/* Blocco allineato a sinistra e giustificato a rettangolo pieno con spaziatura uniforme */}
          <div className="mt-4 lg:mt-5 space-y-4 text-ink-200 text-sm md:text-[15px] leading-[1.58] font-sans font-light max-w-3xl text-justify">
            <p>
              Davide Nigro (dddd00000) is a producer, live performer and sound designer based in Milan, Italy. Rooted in bass music, jungle and dubstep, his work moves between deep low-end pressure, spatial soundscapes and rhythmic tension, bridging dancefloor energy with ambient / dub / leftfield sonorities.
            </p>
            <p>
              Born in Taranto, Puglia, his journey in music began in early childhood, where creativity as a tool of imagination became something of crucial significance for developing artistic vision. The idea of 'building from scratch' has always played a central role in his interests, from physical to immaterial contexts. Practices like exploring the surroundings, observing and especially listening in the name of curiosity and constant discovery, are characterizing elements of a childhood rich in stimuli and often spent outdoor. These defining aspects still describe his natural inclination to approach various creative contexts and expand his research beyond the field of audio.
            </p>
            <p>
              This approach became an integral element of his creative process, in which being able to explore, interpret and notice the environmental details of spaces still are defining concepts of his creative process. This easily became an exercise for listening and deconstructing the sound in order to visualize it as an ensamble of living communicating elements, placed in a field influencing each other. His passion for sound passes through Field Recordings of sonic landscapes, experimental sound design and discovery-oriented music listening – with no boundaries at all – as listening remains to him an act of curiosity and primordial response.
            </p>
          </div>
        </div>

        {/* Open for commissions + pulsante Contact Me */}
        <div className="mt-8 lg:mt-10 pt-5 border-t border-white/[0.04] max-w-3xl space-y-4">
          <div>
            <p className="font-mono text-xs tracking-[0.12em] text-ink-100 uppercase">
              Open for commissions
            </p>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="bg-white text-black px-5 py-2 text-xs font-bold tracking-tight hover:bg-neutral-200 transition-colors duration-300 ease-out cursor-pointer"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>

      {/* Colonna destra: Skills e Software affiancati sulla stessa linea superiore */}
      <aside className="lg:col-start-7 lg:col-span-6 lg:-ml-4 xl:-ml-6 lg:self-start mb-0 text-white px-8 sm:px-10 lg:px-10 py-0 lg:-mr-9 xl:-mr-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 items-start">
          <section className="space-y-1.5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white border-b border-white/15 pb-1.5">
              Skills
            </h2>
            <ul className="pt-2 space-y-1 font-sans text-xs md:text-[13px] text-ink-200 leading-tight">
              {skills.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-[4px] w-[4px] rounded-full bg-ink-200 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white border-b border-white/15 pb-1.5">
              Software
            </h2>
            <ul className="pt-2 space-y-1 font-sans text-xs md:text-[13px] text-ink-200 leading-tight">
              {softwareList.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-[4px] w-[4px] rounded-full bg-ink-200 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </aside>
    </div>
  );
}