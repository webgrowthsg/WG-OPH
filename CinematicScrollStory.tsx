import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { images, lessons, teacher, type SiteImage } from '@/data/siteContent';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StoryScene {
  number: string;
  title: string;
  description: string;
  image: SiteImage;
}

const scenes: StoryScene[] = [
  {
    number: '01',
    title: 'Meet Your Teacher',
    description: teacher.intro,
    image: images.pianistPortrait,
  },
  {
    number: '02',
    title: 'The Art of Piano',
    description: 'Technique, listening and imagination meet at the keyboard — making space for every student to find their own musical voice.',
    image: images.handsPlaying,
  },
  {
    number: '03',
    title: 'Teaching Philosophy',
    description: `${teacher.philosophy[0].body} ${teacher.philosophy[2].body}`,
    image: images.teacherStudent,
  },
  {
    number: '04',
    title: 'Begin Your Journey',
    description: lessons.general.lead,
    image: images.pianoPerformance,
  },
];

function waitForMedia(container: HTMLElement, onReady: () => void): () => void {
  let active = true;
  const removeListeners: Array<() => void> = [];
  const media = Array.from(container.querySelectorAll<HTMLImageElement>('img'));
  const fontsReady = 'fonts' in document ? document.fonts.ready : Promise.resolve();
  const imagesReady = media.map((image) => {
    if (image.complete) {
      return typeof image.decode === 'function' ? image.decode().catch(() => undefined) : Promise.resolve();
    }

    return new Promise<void>((resolve) => {
      const finish = () => {
        image.removeEventListener('load', finish);
        image.removeEventListener('error', finish);
        resolve();
      };
      image.addEventListener('load', finish, { once: true });
      image.addEventListener('error', finish, { once: true });
      removeListeners.push(() => {
        image.removeEventListener('load', finish);
        image.removeEventListener('error', finish);
      });
    });
  });

  Promise.all([fontsReady, ...imagesReady]).then(() => {
    if (active) onReady();
  });

  return () => {
    active = false;
    removeListeners.forEach((remove) => remove());
  };
}

function CinematicScrollStory() {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<Array<HTMLElement | null>>([]);
  const maskRefs = useRef<Array<HTMLDivElement | null>>([]);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const contentRefs = useRef<Array<HTMLDivElement | null>>([]);
  const numberRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const headlineRefs = useRef<Array<HTMLHeadingElement | null>>([]);
  const descriptionRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateMotionPreference);
    return () => mediaQuery.removeEventListener('change', updateMotionPreference);
  }, []);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const container = containerRef.current;
      const sceneNodes = sceneRefs.current.filter((node): node is HTMLElement => node !== null);
      const maskNodes = maskRefs.current.filter((node): node is HTMLDivElement => node !== null);
      const imageNodes = imageRefs.current.filter((node): node is HTMLImageElement => node !== null);
      const contentNodes = contentRefs.current.filter((node): node is HTMLDivElement => node !== null);
      const numberNodes = numberRefs.current.filter((node): node is HTMLSpanElement => node !== null);
      const headlineNodes = headlineRefs.current.filter((node): node is HTMLHeadingElement => node !== null);
      const descriptionNodes = descriptionRefs.current.filter((node): node is HTMLParagraphElement => node !== null);

      if (
        !stage ||
        !container ||
        sceneNodes.length !== scenes.length ||
        maskNodes.length !== scenes.length ||
        imageNodes.length !== scenes.length ||
        contentNodes.length !== scenes.length ||
        numberNodes.length !== scenes.length ||
        headlineNodes.length !== scenes.length ||
        descriptionNodes.length !== scenes.length
      ) {
        return undefined;
      }

      const mediaQueries = gsap.matchMedia();
      let stopMediaReadyRefresh: (() => void) | undefined;

      mediaQueries.add(
        {
          desktop: '(min-width: 1024px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const conditions = context.conditions as { desktop?: boolean; reduceMotion?: boolean };
          if (conditions.reduceMotion) return undefined;

          const isDesktop = Boolean(conditions.desktop);
          const initialClip = 'inset(100% 0% 0% 0%)';
          const fullClip = 'inset(0% 0% 0% 0%)';
          const closedClip = 'inset(0% 0% 100% 0%)';

          gsap.set(sceneNodes, { autoAlpha: 0, zIndex: 1 });
          gsap.set(maskNodes, { clipPath: initialClip });
          gsap.set(contentNodes, { autoAlpha: 0 });
          gsap.set(numberNodes, { autoAlpha: 0, y: 32 });
          gsap.set(headlineNodes, { yPercent: 115 });
          gsap.set(descriptionNodes, { autoAlpha: 0, y: 26 });
          gsap.set(sceneNodes[0], { autoAlpha: 1, zIndex: 2 });
          gsap.set(maskNodes[0], { clipPath: fullClip });
          gsap.set(contentNodes[0], { autoAlpha: 1 });
          gsap.set(numberNodes[0], { autoAlpha: 1, y: 0 });
          gsap.set(headlineNodes[0], { yPercent: 0 });
          gsap.set(descriptionNodes[0], { autoAlpha: 1, y: 0 });

          const timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: stage,
              start: 'top top',
              end: isDesktop ? () => `+=${Math.round(window.innerHeight * 3.2)}` : 'bottom 20%',
              pin: isDesktop ? stage : false,
              scrub: 1,
              anticipatePin: isDesktop ? 1 : 0,
              invalidateOnRefresh: true,
            },
          });

          for (let index = 0; index < scenes.length - 1; index += 1) {
            const outgoing = index;
            const incoming = index + 1;
            const start = index;

            timeline.addLabel(`transition-${scenes[incoming].number}`, start);
            timeline.set(sceneNodes[incoming], { autoAlpha: 1, zIndex: 30 }, start + 0.05);
            timeline.set(sceneNodes[outgoing], { zIndex: 20 }, start + 0.05);
            timeline.to(imageNodes[outgoing], { scale: 1.1, xPercent: index % 2 === 0 ? -3 : 3, yPercent: -4, duration: 0.8 }, start);
            timeline.to(imageNodes[incoming], { scale: 1.02, xPercent: index % 2 === 0 ? 2 : -2, duration: 0.9 }, start + 0.08);
            timeline.to(maskNodes[incoming], { clipPath: fullClip, duration: 0.72 }, start + 0.08);
            timeline.to(contentNodes[outgoing], { autoAlpha: 0, y: -18, duration: 0.18 }, start + 0.4);
            timeline.to(maskNodes[outgoing], { clipPath: closedClip, duration: 0.58 }, start + 0.45);
            timeline.to(contentNodes[incoming], { autoAlpha: 1, y: 0, duration: 0.1 }, start + 0.45);
            timeline.fromTo(numberNodes[incoming], { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.2 }, start + 0.48);
            timeline.fromTo(headlineNodes[incoming], { yPercent: 115 }, { yPercent: 0, duration: 0.28 }, start + 0.52);
            timeline.fromTo(descriptionNodes[incoming], { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.2 }, start + 0.72);
          }

          timeline.to(imageNodes[scenes.length - 1], { scale: 1.045, yPercent: -1, duration: 0.34 }, 3.02);
          timeline.to({}, { duration: 0.28 }, 3.34);

          stopMediaReadyRefresh = waitForMedia(container, () => ScrollTrigger.refresh());
          return () => {
            stopMediaReadyRefresh?.();
            stopMediaReadyRefresh = undefined;
            timeline.kill();
          };
        },
      );

      return () => {
        stopMediaReadyRefresh?.();
        mediaQueries.revert();
      };
    },
    { scope: containerRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  const stageClass = reducedMotion ? 'relative flex flex-col' : 'relative h-[100svh] min-h-[620px]';
  const sceneClass = reducedMotion ? 'relative min-h-[100svh]' : 'absolute inset-0';

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-[var(--color-surface-dark)]" aria-label="A story in four scenes">
      <div ref={stageRef} className={stageClass}>
        {scenes.map((scene, index) => (
          <article
            key={scene.number}
            ref={(node) => {
              sceneRefs.current[index] = node;
            }}
            className={`${sceneClass} overflow-hidden bg-[var(--color-surface-dark)]`}
            style={reducedMotion ? undefined : { opacity: index === 0 ? 1 : 0, zIndex: index === 0 ? 2 : 1 }}
            aria-labelledby={`story-title-${scene.number}`}
          >
            <div
              ref={(node) => {
                maskRefs.current[index] = node;
              }}
              className="absolute inset-0 overflow-hidden"
              style={reducedMotion ? undefined : { clipPath: index === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
            >
              <img
                ref={(node) => {
                  imageRefs.current[index] = node;
                }}
                src={scene.image.src}
                alt={scene.image.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                style={{ objectPosition: scene.image.cropPosition }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-dark)]/95 via-[var(--color-surface-dark)]/35 to-[var(--color-surface-dark)]/10" />
              <a
                href={scene.image.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-5 right-5 z-20 text-[var(--text-eyebrow)] text-[var(--color-text-on-dark-muted)] underline decoration-[var(--color-secondary)] underline-offset-2 transition-colors hover:text-[var(--color-secondary)]"
              >
                {scene.image.attribution}
              </a>
            </div>

            <div
              ref={(node) => {
                contentRefs.current[index] = node;
              }}
              className="container-site relative z-10 flex h-full items-end pb-16 pt-32 sm:pb-20 md:pb-24"
            >
              <div className="max-w-4xl">
                <span
                  ref={(node) => {
                    numberRefs.current[index] = node;
                  }}
                  className="block font-[var(--font-body)] text-[var(--text-small)] font-bold uppercase tracking-[0.24em] text-[var(--color-secondary)]"
                >
                  {scene.number}
                </span>
                <div className="mt-4 overflow-hidden">
                  <h2
                    id={`story-title-${scene.number}`}
                    ref={(node) => {
                      headlineRefs.current[index] = node;
                    }}
                    className="max-w-3xl font-[var(--font-heading)] text-[var(--text-hero)] leading-[var(--leading-tight)] text-[var(--color-text-on-dark)]"
                  >
                    {scene.title}
                  </h2>
                </div>
                <p
                  ref={(node) => {
                    descriptionRefs.current[index] = node;
                  }}
                  className="mt-6 max-w-xl text-[var(--text-body)] leading-[var(--leading-loose)] text-[var(--color-text-on-dark-muted)]"
                >
                  {scene.description}
                </p>
                {index === scenes.length - 1 && (
                  <Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-[var(--text-small)] font-bold uppercase tracking-[0.16em] text-[var(--color-secondary)] transition-colors hover:text-[var(--color-text-on-dark)]">
                    Start a conversation <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CinematicScrollStory;
