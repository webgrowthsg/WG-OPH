import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Photo from '@/components/Photo';
import { images, teacher } from '@/data/siteContent';

function About() {
  return (
    <>
      <Seo path="/about" />

      <section className="container-site pt-[var(--space-section-sm)]">
        <div className="max-w-3xl">
          <p className="eyebrow">About</p>
          <h1 className="heading-xl mt-4">{teacher.shortName}</h1>
          <hr className="divider-gold mt-6" />
          <p className="body-copy mt-8 text-[1.125rem] leading-[var(--leading-loose)]">{teacher.aboutLead}</p>
        </div>
      </section>

      <section className="container-site py-[var(--space-section-sm)]">
        <div className="grid items-start gap-12 md:grid-cols-5">
          <Photo image={images.pianistPortrait} className="aspect-[3/4] md:col-span-2" loading="eager" />
          <div className="md:col-span-3">
            {teacher.aboutBody.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="body-copy mb-5">
                {paragraph}
              </p>
            ))}
            <p className="mt-6 rounded-[var(--radius-panel)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-[var(--text-small)] leading-[var(--leading-loose)] text-[var(--color-text-muted)]">
              Note: this biography is placeholder copy. No credentials, institutions or achievements are claimed — replace it with the teacher's real story before launch.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-[var(--space-section)]">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">Teaching philosophy</p>
            <h2 className="heading-lg mt-4">How lessons are taught</h2>
            <hr className="divider-gold mt-5" />
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {teacher.philosophy.map((item, index) => (
              <article key={item.title} className="border-t border-[var(--color-border)] pt-6">
                <p className="font-[var(--font-heading)] text-3xl text-[var(--color-secondary)]">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="heading-md mt-4">{item.title}</h3>
                <p className="body-copy mt-3">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-[var(--space-section)]">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 className="heading-lg mt-4">A studio built on patience</h2>
            <hr className="divider-gold mt-5" />
            <p className="body-copy mt-6">
              Placeholder paragraph: summarise teaching experience in general terms — the range of ages and levels taught, the settings (private studio, schools, workshops) — without inventing specific numbers, diplomas or employers.
            </p>
            <Link to="/contact" className="btn-primary mt-8">
              Enquire about lessons
            </Link>
          </div>
          <Photo image={images.teacherStudent} className="aspect-[4/3]" />
        </div>
      </section>
    </>
  );
}

export default About;
