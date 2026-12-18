import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';

interface ComingSoonPageProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageId: string;
}

/**
 * Elegant placeholder for pages delivered in later phases.
 * Keeps all navigation functional while the build progresses.
 */
export default function ComingSoonPage({ eyebrow, title, subtitle, imageId }: ComingSoonPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} imageId={imageId} />
      <section className="py-20 lg:py-24">
        <div className="container-lux mx-auto max-w-2xl text-center">
          <p className="eyebrow">Next Phase</p>
          <h2 className="mt-4 font-serif text-3xl font-light md:text-4xl">
            This chapter is being <em className="text-gold-dark">written.</em>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-charcoal/65">
            The full {title.toLowerCase()} experience is crafted in an upcoming phase of
            this build. Every navigation route is already live — return home or
            explore what's finished.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/">Return Home</Button>
            <Button to="/gallery" variant="outline-dark">
              View Gallery
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
