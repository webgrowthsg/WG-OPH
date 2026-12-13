import type { SiteImage } from '@/data/siteContent';

interface PhotoProps {
  image: SiteImage;
  className?: string;
  /** Set on dark backgrounds so the attribution chip stays readable */
  showAttribution?: boolean;
  loading?: 'eager' | 'lazy';
}

/**
 * Renders a centrally configured photograph with its crop position
 * and a small source-attribution chip (when one is provided).
 */
function Photo({ image, className = '', showAttribution = true, loading = 'lazy' }: PhotoProps) {
  return (
    <figure className={`relative overflow-hidden rounded-[var(--radius-image)] ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        loading={loading}
        style={{ objectPosition: image.cropPosition }}
        className="h-full w-full object-cover"
      />
      {showAttribution && (
        <figcaption className="absolute bottom-3 left-3 right-3">
          <a
            href={image.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block max-w-full rounded-[var(--radius-pill)] bg-[var(--color-primary)]/80 px-3 py-1 text-[var(--text-eyebrow)] leading-snug text-[var(--color-text-on-dark)]/90 underline decoration-[var(--color-secondary)] underline-offset-2 transition-colors hover:text-[var(--color-secondary)]"
          >
            {image.attribution}
          </a>
        </figcaption>
      )}
    </figure>
  );
}

export default Photo;
