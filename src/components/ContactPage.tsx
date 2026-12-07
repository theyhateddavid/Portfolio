import { FormEvent, useState } from 'react';
import Header from '@/components/Header';

function navigate(href: string): void {
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'error';

const CONTACT_EMAIL = 'dddd00000contact@gmail.com';
const INSTAGRAM_CONTACT_URL = 'https://www.instagram.com/dddd00000___/';
const BANDCAMP_URL = 'https://dddd00000.bandcamp.com/';
const SOUNDCLOUD_URL =
  'https://soundcloud.com/dddd00000?utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing';
const APPLE_MUSIC_URL = 'https://music.apple.com/it/artist/dddd00000/1847136016';
const LINKTREE_URL = 'https://linktr.ee/dddd00000';

function ContactMarqueeSegment() {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          className="text-[12px] font-semibold leading-none select-none inline-flex items-center text-neutral-950"
        >
          <span className="lowercase font-semibold tracking-[-0.03em] inline-block origin-left scale-x-[1.18] text-neutral-950">
            dddd00000
          </span>
          <span className="text-sm leading-none ml-12 mr-10 shrink-0 inline-block text-neutral-950">
            •
          </span>
        </span>
      ))}
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');

  const mailtoFallbackHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject.trim() || 'Contact from dddd00000'
  )}&body=${encodeURIComponent(
    `Name: ${name.trim() || '-'}\nEmail: ${email.trim() || '-'}\n\n${message.trim()}`
  )}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Inserisci almeno la tua email e il messaggio prima di inviare.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim() || 'Anonymous',
          email: email.trim(),
          _subject: subject.trim() || 'New message from Contact page',
          message: message.trim(),
          _captcha: 'false',
        }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('sent');
      setFeedback('Sent');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Invio diretto non riuscito (se è la prima volta, conferma l’attivazione tramite l’email di verifica o usa il client mail qui sotto).'
      );
    }
  }

  return (
    <div className="contact-page min-h-screen w-full bg-black text-white flex flex-col justify-between">
      <div>
        <style>{`
          @keyframes contactDdddMarqueeSeamless {
            0% {
              transform: translate3d(0, 0, 0);
            }
            100% {
              transform: translate3d(-50%, 0, 0);
            }
          }
          .contact-dddd-marquee-track {
            display: flex;
            width: max-content;
            will-change: transform;
            animation: contactDdddMarqueeSeamless 28s linear infinite;
          }
          .contact-page .contact-header-wrap,
          .contact-page .contact-header-wrap > *,
          .contact-page header {
            background: transparent !important;
            background-image: none !important;
            backdrop-filter: none !important;
            box-shadow: none !important;
            border: 0 !important;
          }
        `}</style>

        {/* Barretta grigia superiore sottile */}
        <div
          className="fixed top-0 left-0 right-0 z-[70] h-[1.5px] bg-[#2F3136] pointer-events-none select-none"
          aria-hidden="true"
        />

        {/* Barra breaking news bianca con testo nero identica all'Header */}
        <div
          className="fixed top-[1.5px] left-0 right-0 z-[60] h-7 flex items-center overflow-hidden bg-white text-neutral-950"
          style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
        >
          <div className="contact-dddd-marquee-track">
            <ContactMarqueeSegment />
            <ContactMarqueeSegment />
          </div>
        </div>

        {/* Barretta grigia inferiore sottile sotto la barra breaking news */}
        <div
          className="fixed top-[29.5px] left-0 right-0 z-[70] h-[1.5px] bg-[#2F3136] pointer-events-none select-none"
          aria-hidden="true"
        />

        {/* Header con menu in alto a destra */}
        <div className="contact-header-wrap">
          <Header />
        </div>

        <div className="w-full px-6 sm:px-9 md:px-12 pt-40 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-stretch">
            {/* Colonna sinistra: titolo, linea spessa, intro centrata tra le linee, email/ig centrati tra le linee, links */}
            <div className="lg:col-span-5 max-w-xl flex flex-col justify-between">
              <div>
                <h1 className="!normal-case font-sans text-5xl md:text-7xl font-black tracking-tight text-white leading-none">
                  Contacts
                </h1>

                <div
                  aria-hidden="true"
                  className="mt-4 md:mt-6 h-[2px] bg-white/25"
                />

                {/* Introduzione centrata verticalmente tra linea spessa e linea sottile */}
                <div className="py-6 md:py-7 text-xs md:text-[13px] leading-relaxed">
                  <p className="text-white/80">
                    Live, Bookings, Sound Design, collaborations or any other general inquiries. You can get in touch with me directly through the form or use the contact information listed below.
                  </p>
                </div>

                {/* Email e Instagram centrati verticalmente tra le due linee grigie chiare */}
                <div className="border-t border-b border-white/15 py-6 md:py-7">
                  <div className="space-y-2 font-sans text-xs md:text-[13px] font-light leading-relaxed">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="block text-ink-100 hover:text-ink-50 transition-colors duration-500"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <a
                      href={INSTAGRAM_CONTACT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-ink-100 hover:text-ink-50 transition-colors duration-500"
                    >
                      Instagram: @dddd00000___
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 mt-8 lg:mt-0">
                <div className="text-[11px] uppercase tracking-[0.08em] text-white/45">
                  Links
                </div>

                <div className="space-y-1.5 text-xs md:text-[13px]">
                  <div>
                    <a
                      href={APPLE_MUSIC_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/85 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors duration-300 ease-out"
                    >
                      Apple Music
                    </a>
                  </div>
                  <div>
                    <a
                      href={SOUNDCLOUD_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/85 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors duration-300 ease-out"
                    >
                      SoundCloud
                    </a>
                  </div>
                  <div>
                    <a
                      href={BANDCAMP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/85 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors duration-300 ease-out"
                    >
                      Bandcamp
                    </a>
                  </div>
                  <div>
                    <a
                      href={LINKTREE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/85 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors duration-300 ease-out"
                    >
                      Linktree
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Colonna destra: riquadro Bookings / Inquiries allineato alla linea grigia sotto Contacts */}
            <div className="lg:col-span-7 mt-[66px] md:mt-[98px]">
              <form
                onSubmit={handleSubmit}
                className="w-full border border-neutral-300 bg-white text-neutral-950 p-5 sm:p-6 space-y-3.5"
              >
                <div className="flex items-baseline justify-between border-b border-neutral-300 pb-2.5">
                  <h2 className="text-sm md:text-[18px] font-bold tracking-tight text-neutral-950">
                    Bookings / Inquiries
                  </h2>
                  <span className="text-[11px] text-neutral-500"></span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <label className="block space-y-1">
                    <span className="text-[11px] text-neutral-600">Name *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className="w-full border border-neutral-300 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-700 focus:bg-white focus:outline-none transition-colors duration-300 ease-out"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-[11px] text-neutral-600">Your Email *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@domain.com"
                      className="w-full border border-neutral-300 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-700 focus:bg-white focus:outline-none transition-colors duration-300 ease-out"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-[11px] text-neutral-600">Subject</span>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder=""
                      className="w-full border border-neutral-300 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-700 focus:bg-white focus:outline-none transition-colors duration-300 ease-out"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-[11px] text-neutral-600">Message *</span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder=""
                    className="w-full resize-none border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-700 focus:bg-white focus:outline-none transition-colors duration-300 ease-out"
                  />
                </label>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="mt-2.5 bg-neutral-950 text-white px-4 py-2 text-xs font-bold tracking-tight hover:bg-neutral-800 disabled:opacity-50 transition-colors duration-300 ease-out cursor-pointer"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Email'}
                  </button>

                  <a
                    href={mailtoFallbackHref}
                    className="mt-2.5 text-xs text-neutral-600 hover:text-neutral-950 transition-colors duration-300 ease-out"
                  >
                    Open in client
                  </a>
                </div>

                {feedback && (
                  <p
                    className={`pt-1 text-xs leading-relaxed ${
                      status === 'sent' ? 'text-neutral-900 font-medium' : 'text-neutral-700'
                    }`}
                  >
                    {feedback}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer grigio scuro con scritte discrete */}
      <footer className="w-full bg-[#141414] text-white">
        <div className="w-full px-6 sm:px-9 md:px-12 py-6 md:py-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <ul className="flex flex-col gap-0.5 font-sans text-xs font-normal text-white/45">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="text-white/45 hover:text-white transition-colors duration-300 ease-out cursor-pointer"
                >
                  Back to home
                </button>
              </li>
            </ul>

            <div className="font-sans text-xs font-normal text-white/45 sm:text-right">
              © 2026 Davide Nigro — All signals reserved
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}