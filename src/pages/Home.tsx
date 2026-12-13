import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import CinematicScrollStory from '@/components/CinematicScrollStory';
import Photo from '@/components/Photo';
import { images, lessons, teacher } from '@/data/siteContent';

function Home() {
  return (
    <>
      <Seo path="/" />

      <CinematicScrollStory />

      {/* Introduction */}
      <section className="container-site py-[var(--space-section)]">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Photo image={images.handsPlaying} className="aspect-[4/3]" loading="eager" />
          <div>
            <p className="eyebrow">Welcome</p>
            <h2 className="heading-lg mt-4">The studio</h2>
            <hr className="divider-gold mt-5" />
            <p className="body-copy mt-6">{teacher.intro}</p>
            <p className="body-copy mt-4">
              Lessons are one-to-one and unhurried — a place where beginners feel welcome and returning players find their way back.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-[var(--text-small)] font-bold uppercase tracking-[0.16em] text-[var(--color-secondary-deep)] transition-colors hover:text-[var(--color-primary)]">
              Meet the teacher <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Lesson overview */}
      <section className="bg-[var(--color-surface)] py-[var(--space-section)]">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">Lessons</p>
            <h2 className="heading-lg mt-4">Three ways to learn</h2>
            <hr className="divider-gold mt-5" />
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {[
              { to: '/piano-lessons', image: images.grandPianoInterior, title: 'Piano Lessons', text: lessons.general.lead },
              { to: '/children-piano-lessons', image: images.teacherStudent, title: "Children's Lessons", text: lessons.children.lead },
              { to: '/adult-piano-lessons', image: images.pianoPerformance, title: 'Adult Lessons', text: lessons.adults.lead },
            ].map((item) => (
              <article key={item.to} className="group">
                <Link to={item.to} className="block">
                  <Photo image={item.image} className="aspect-[4/3] transition-transform duration-[var(--transition-base)] group-hover:scale-[1.01]" showAttribution={false} />
                  <h3 className="heading-md mt-5 transition-colors group-hover:text-[var(--color-secondary-deep)]">{item.title}</h3>
                  <p className="body-copy mt-3 text-[var(--text-small)] leading-[var(--leading-loose)]">{item.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[var(--text-eyebrow)] font-bold uppercase tracking-[0.18em] text-[var(--color-secondary-deep)]">
                    Learn more <ArrowRight size={13} />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-site py-[var(--space-section)]">
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-[var(--color-surface-dark)] px-8 py-16 text-center md:px-16">
          <Photo image={images.pianoDetail} className="absolute inset-0 opacity-20" showAttribution={false} />
          <div className="relative">
            <p className="eyebrow eyebrow-dark">Begin</p>
            <h2 className="mt-4 font-[var(--font-heading)] text-[var(--text-h2)] leading-[var(--leading-heading)] text-[var(--color-text-on-dark)]">
              The first conversation is the easiest step
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[var(--color-text-on-dark-muted)] leading-[var(--leading-loose)]">
              Ask about availability, teaching approach, or simply whether lessons are right for you or your child. No commitment required.
            </p>
            <Link to="/contact" className="btn-primary mt-9">
              Get in touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
