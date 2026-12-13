import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Photo from '@/components/Photo';
import { images, lessons } from '@/data/siteContent';

function PianoLessons() {
  const { general } = lessons;
  return (
    <>
      <Seo path="/piano-lessons" />

      <section className="container-site pt-[var(--space-section-sm)]">
        <div className="max-w-3xl">
          <p className="eyebrow">{general.eyebrow}</p>
          <h1 className="heading-xl mt-4">{general.title}</h1>
          <hr className="divider-gold mt-6" />
          <p className="body-copy mt-8 text-[1.125rem] leading-[var(--leading-loose)]">{general.lead}</p>
        </div>
      </section>

      <section className="container-site py-[var(--space-section-sm)]">
        <Photo image={images.handsPlaying} className="aspect-[21/9]" loading="eager" />
      </section>

      <section className="container-site pb-[var(--space-section-sm)]">
        <div className="grid gap-10 md:grid-cols-3">
          {general.approach.map((item, index) => (
            <article key={item.title} className="border-t border-[var(--color-border)] pt-6">
              <p className="text-[var(--text-eyebrow)] font-bold uppercase tracking-[0.2em] text-[var(--color-secondary-deep)]">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h2 className="heading-md mt-4">{item.title}</h2>
              <p className="body-copy mt-3">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-[var(--space-section)]">
        <div className="container-site grid items-start gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Practical details</p>
            <h2 className="heading-lg mt-4">What to expect</h2>
            <hr className="divider-gold mt-5" />
            <dl className="mt-8">
              {general.details.map((detail) => (
                <div key={detail.label} className="flex flex-col gap-1 border-b border-[var(--color-border)] py-4 sm:flex-row sm:gap-6">
                  <dt className="w-40 shrink-0 text-[var(--text-small)] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">{detail.label}</dt>
                  <dd className="body-copy leading-[var(--leading-body)]">{detail.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[var(--text-small)] leading-[var(--leading-loose)] text-[var(--color-text-muted)]">
              Fees and scheduling are not listed here on purpose — they are personal to each studio and shared directly during the enquiry conversation.
            </p>
          </div>
          <div className="grid gap-8">
            <Photo image={images.pianoPerformance} className="aspect-[4/3]" />
            <Photo image={images.pianoDetail} className="aspect-[4/3]" />
          </div>
        </div>
      </section>

      <section className="container-site py-[var(--space-section)]">
        <div className="container-prose text-center">
          <h2 className="heading-lg">Not sure where to fit?</h2>
          <p className="body-copy mt-5">
            Read about lessons for <Link className="text-[var(--color-secondary-deep)] underline decoration-[var(--color-secondary)] underline-offset-4" to="/children-piano-lessons">children</Link> or{' '}
            <Link className="text-[var(--color-secondary-deep)] underline decoration-[var(--color-secondary)] underline-offset-4" to="/adult-piano-lessons">adults</Link> — or simply{' '}
            <Link className="text-[var(--color-secondary-deep)] underline decoration-[var(--color-secondary)] underline-offset-4" to="/contact">get in touch</Link> and ask.
          </p>
        </div>
      </section>
    </>
  );
}

export default PianoLessons;
