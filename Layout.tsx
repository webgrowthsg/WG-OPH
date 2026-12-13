import { useEffect, useState } from 'react';
import { Link, NavLink as RouterNavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { contact, footerNote, navigation, teacher } from '@/data/siteContent';

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-[var(--font-body)] text-[var(--text-small)] uppercase tracking-[0.16em] transition-colors duration-[var(--transition-base)] ${
      isActive
        ? 'text-[var(--color-secondary-deep)]'
        : 'text-[var(--color-text-muted)] hover:text-[var(--color-primary)]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-[var(--transition-base)] ${
        scrolled
          ? 'bg-[var(--color-background)]/95 shadow-[var(--shadow-soft)] backdrop-blur-sm'
          : 'bg-[var(--color-background)]'
      }`}
    >
      <div className="container-site flex items-center justify-between py-5">
        <Link to="/" className="font-[var(--font-heading)] text-xl tracking-wide text-[var(--color-text)]" onClick={() => setOpen(false)}>
          {teacher.shortName}
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.main.map((link) => (
            <RouterNavLink key={link.href} to={link.href} className={linkClass} end={link.href === '/'}>
              {link.label}
            </RouterNavLink>
          ))}
          <RouterNavLink to="/contact" className="btn-primary !py-2.5 !px-6" end>
            Trial Lesson
          </RouterNavLink>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-[var(--color-text)] transition-colors hover:text-[var(--color-secondary-deep)] lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-[var(--color-border)] bg-[var(--color-background)] lg:hidden" aria-label="Mobile navigation">
          <div className="container-site flex flex-col gap-1 py-4">
            {navigation.main.map((link) => (
              <RouterNavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  `rounded-[var(--radius-panel)] px-4 py-3 font-[var(--font-body)] text-sm uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'bg-[var(--color-secondary-soft)]/60 text-[var(--color-secondary-deep)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-primary)]'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </RouterNavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-[var(--space-section)] bg-[var(--color-surface-dark)]">
      <div className="container-site grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-[var(--font-heading)] text-2xl text-[var(--color-text-on-dark)]">{teacher.shortName}</p>
          <p className="mt-2 text-[var(--text-small)] uppercase tracking-[0.2em] text-[var(--color-secondary)]">{teacher.role}</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
          {navigation.main.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-[var(--text-small)] uppercase tracking-[0.16em] text-[var(--color-text-on-dark-muted)] transition-colors hover:text-[var(--color-secondary)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="text-[var(--text-small)] leading-[var(--leading-loose)] text-[var(--color-text-on-dark-muted)]">
          <p>{contact.location}</p>
          <p className="mt-1">{contact.emailConfigured ? contact.email : 'Email address to be confirmed'}</p>
          <p className="mt-1">{contact.phoneConfigured ? contact.phone : 'Phone number to be confirmed'}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-site py-5 text-[var(--text-eyebrow)] leading-relaxed text-[var(--color-text-on-dark-muted)]">
          {footerNote}
        </p>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
