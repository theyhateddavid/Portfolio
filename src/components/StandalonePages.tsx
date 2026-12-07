import PageLayout from '@/components/PageLayout';
import AudioPlayer from '@/components/AudioPlayer';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Portfolio from '@/components/Portfolio';
import Resume from '@/components/Resume';

export function DemoPage() {
  return (
    <PageLayout
      index="01 / dddd00000"
      title="dddd00000"
      intro="From Ambient studies to Heavy Low-Ends. Released Music, from an ongoing practice."
      lightFooter
    >
      <AudioPlayer />
    </PageLayout>
  );
}

export function PortfolioPage() {
  return (
    <PageLayout index="02 / Portfolio" title="Artist" intro="">
      <Portfolio />
    </PageLayout>
  );
}

export function GalleryPage() {
  return (
    <PageLayout
      index="03 / Gallery"
      title="Gallery"
      intro="A visual field for the spaces, objects and gestures that inform the work."
      theme="light"
      hideHeaderBlock
    >
      <Gallery />
    </PageLayout>
  );
}

export function ArchivePage() {
  return (
    <PageLayout
      index="04 / Archive"
      title="Works"
      intro="Sound Design, Re-design, Scoring and Post Audio."
    >
      <div className="pb-28 md:pb-44">
        <Resume />
      </div>
    </PageLayout>
  );
}

export function AboutPage() {
  return (
    <PageLayout
      index="05 / About"
      title="About"
      intro=""
    >
      <About />
    </PageLayout>
  );
}