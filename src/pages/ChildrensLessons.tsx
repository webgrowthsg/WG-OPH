import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Photo from '@/components/Photo';
import { images, lessons } from '@/data/siteContent';

function ChildrensLessons() {
  const { children } = lessons;
  return (
    <>
      <Seo path="/children-piano-lessons" />

      <section className="container-site pt-[var(--space-section-sm)]">
        <div className="max-w-3xl">
          <p className="eyebrow">{children.eyebrow}</p>
          <h1 className="heading-xl mt-4">{children.title}</h1>
          <hr className="divider-gold mt-6" />
          <p className="body-copy mt-8 text-[1.125rem] leading-[var(--leading-loose)]">{children.lead}</p>
          <p className="mt-4 text-[var(--text-small)] uppercase tracking-[0.16em] text-[var(--color-secondary-deep)]">{children.ages}</p>
        </div>
      </section>

      <section className="container-site py-[var(--space-section-sm)]">
        <div className="grid items-start gap-12 md:grid-cols-2">
          <Photo image={images.teacherStudent} className="aspect-[4/3] md:sticky md:top-28" loading="eager" />
          <div className="flex flex-col gap-10">
            {children.points.map((point) => (
              <article key={point.title} className="border-b border-[var(--color-border)] pb-8 last:border-none">
                <h2 className="heading-md">{point.title}</h2>
                <p className="body-copy mt-3">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-[var(--space-section)]">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <Photo image={images.handsPlaying} className="aspect-[4/3]" />
          <div>
            <p className="eyebrow">For parents</p>
            <h2 className="heading-lg mt-4">Is my child ready?</h2>
            <hr className="divider-gold mt-5" />
            <p className="body-copy mt-6">{children.parentNote}</p>
            <p className="body-copy mt-4">
              A good readiness signal is simple: your child enjoys songs, moves to music, or asks about the piano. Attention spans grow inside lessons — they do not need to arrive fully formed.
            </p>
            <Link to="/contact" className="btn-primary mt-8">
              Book a trial lesson
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ChildrensLessons;
