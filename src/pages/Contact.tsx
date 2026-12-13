import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import Seo from '@/components/Seo';
import Photo from '@/components/Photo';
import { contact, enquiryEmailHref, images } from '@/data/siteContent';

function Contact() {
  return (
    <>
      <Seo path="/contact" />

      <section className="container-site pt-[var(--space-section-sm)]">
        <div className="max-w-3xl">
          <p className="eyebrow">Contact</p>
          <h1 className="heading-xl mt-4">Enquire about a trial lesson</h1>
          <hr className="divider-gold mt-6" />
          <p className="body-copy mt-8 text-[1.125rem] leading-[var(--leading-loose)]">
            The easiest way to start is a short, informal conversation — about your goals, your child's age, or anything else on your mind. No commitment, no pressure.
          </p>
        </div>
      </section>

      <section className="container-site py-[var(--space-section-sm)]">
        <div className="grid items-start gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-8">
            {/* Email / enquiry CTA */}
            <article className="rounded-[var(--radius-panel)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
              <div className="flex items-center gap-3">
                <Mail size={20} strokeWidth={1.5} className="text-[var(--color-secondary-deep)]" />
                <h2 className="heading-md">Enquiry by email</h2>
              </div>
              {enquiryEmailHref ? (
                <>
                  <p className="body-copy mt-4">Write to arrange a trial lesson or ask any question about lessons:</p>
                  <a href={enquiryEmailHref} className="btn-primary mt-6">
                    Email the studio
                  </a>
                  <p className="mt-4 text-[var(--text-small)] text-[var(--color-text-muted)]">{contact.email}</p>
                </>
              ) : (
                <>
                  <p className="body-copy mt-4">
                    A real email address is not configured yet, so this is a clearly labelled placeholder rather than a link that goes nowhere.
                  </p>
                  <p className="mt-4 rounded-[var(--radius-panel)] bg-[var(--color-secondary-soft)]/60 p-4 text-[var(--text-small)] font-bold uppercase tracking-[0.14em] text-[var(--color-secondary-deep)]">
                    Email placeholder — set the real address in siteContent.ts
                  </p>
                </>
              )}
            </article>

            {/* Phone */}
            <article className="rounded-[var(--radius-panel)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
              <div className="flex items-center gap-3">
                <Phone size={20} strokeWidth={1.5} className="text-[var(--color-secondary-deep)]" />
                <h2 className="heading-md">By phone</h2>
              </div>
              <p className="body-copy mt-4">{contact.phoneConfigured ? contact.phone : 'Phone number to be confirmed'}</p>
            </article>

            {/* Location */}
            <article className="rounded-[var(--radius-panel)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
              <div className="flex items-center gap-3">
                <MapPin size={20} strokeWidth={1.5} className="text-[var(--color-secondary-deep)]" />
                <h2 className="heading-md">Where lessons happen</h2>
              </div>
              <p className="body-copy mt-4">{contact.location}</p>
              <p className="body-copy mt-2">{contact.serviceArea}</p>
            </article>

            {/* Hours */}
            <article className="rounded-[var(--radius-panel)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
              <div className="flex items-center gap-3">
                <Clock size={20} strokeWidth={1.5} className="text-[var(--color-secondary-deep)]" />
                <h2 className="heading-md">Lesson times</h2>
              </div>
              <p className="body-copy mt-4">{contact.hours}</p>
            </article>
          </div>

          <div className="grid gap-8 md:sticky md:top-28">
            <Photo image={images.grandPianoInterior} className="aspect-[4/5]" loading="eager" />
            <p className="text-[var(--text-small)] leading-[var(--leading-loose)] text-[var(--color-text-muted)]">
              When you write, it helps to mention who the lessons are for (you or your child), any previous experience, and roughly what you would like to play.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
