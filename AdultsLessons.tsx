import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Photo from '@/components/Photo';
import { images, lessons } from '@/data/siteContent';

function AdultsLessons() {
  const { adults } = lessons;
  return (
    <>
      <Seo path="/adult-piano-lessons" />

      <section className="container-site pt-[var(--space-section-sm)]">
        <div className="max-w-3xl">
          <p className="eyebrow">{adults.eyebrow}</p>
          <h1 className="heading-xl mt-4">{adults.title}</h1>
          <hr className="divider-gold mt-6" />
          <p className="body-copy mt-8 text-[1.125rem] leading-[var(--leading-loose)]">{adults.lead}</p>
        </div>
      </section>

      <section className="container-site py-[var(--space-section-sm)]">
        <Photo image={images.pianoPerformance} className="aspect-[21/9]" loading="eager" />
      </section>

      <section className="container-site pb-[var(--space-section-sm)]">
        <div className="grid gap-10 md:grid-cols-2">
          {adults.points.map((point) => (
            <article key={point.title} className="border-t border-[var(--color-border)] pt-6">
              <h2 className="heading-md">{point.title}</h2>
              <p className="body-copy mt-3">{point.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-surface-dark)] py-[var(--space-section)]">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow eyebrow-dark">A note for adult learners</p>
            <h2 className="mt-4 font-[var(--font-heading)] text-[var(--text-h2)] leading-[var(--leading-heading)] text-[var(--color-text-on-dark)]">
              "I wish I had started sooner" is heard often — "I'm too late" never once
            </h2>
            <hr className="divider-gold mt-6" />
            <p className="mt-6 leading-[var(--leading-loose)] text-[var(--color-text-on-dark-muted)]">{adults.adultNote}</p>
            <Link to="/contact" className="btn-primary mt-8">
              Enquire today
            </Link>
          </div>
          <Photo image={images.grandPianoInterior} className="aspect-[3/4] max-w-md md:justify-self-end" />
        </div>
      </section>
    </>
  );
}

export default AdultsLessons;
