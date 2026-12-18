import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center pt-20">
      <div className="container-lux max-w-xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-5 font-serif text-5xl font-light md:text-6xl">
          Lost in <em className="text-gold-dark">Elegance?</em>
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-charcoal/65">
          The corridor you followed leads nowhere. Allow us to escort you back
          to the house.
        </p>
        <div className="mt-9">
          <Button to="/">Return Home</Button>
        </div>
      </div>
    </section>
  );
}
