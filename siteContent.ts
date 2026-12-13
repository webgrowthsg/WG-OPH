/*
 * Central content configuration for the piano teacher website.
 * Every page component reads from this file — no teacher details,
 * copy, or image paths are hardcoded in pages. Replace the
 * placeholders here to rebrand the entire site.
 */

export interface SiteImage {
  src: string;
  alt: string;
  /** CSS object-position value controlling the crop of wide/narrow renders */
  cropPosition: string;
  /** Human-readable credit for the licensed source; shown where the image appears */
  attribution: string;
  /** Public source page for the local image, used by the attribution link */
  sourceUrl: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

/* ------------------------------------------------------------------ */
/* Domain & SEO configuration                                          */
/* ------------------------------------------------------------------ */

/**
 * Canonical origin used for sitemap URLs, canonical links and
 * social tags. Do NOT enter a production domain you have not
 * registered — leave the placeholder until launch.
 */
export const CANONICAL_DOMAIN = 'https://www.example-piano-studio.com';

export const SITE_NAME = 'Odelia Piano House';

/* ------------------------------------------------------------------ */
/* Teacher identity (placeholders — replace with real details)         */
/* ------------------------------------------------------------------ */

export const teacher = {
  name: 'Odelia Piano House',
  initials: 'CW',
  /** Short form used in the navigation and footer */
  shortName: 'Odelia Chin',
  role: 'Independent Piano Teacher',
  tagline: 'Classical piano taught with patience, craft and joy',
  intro:
    'An independent piano teacher welcoming students of every age and level — from first notes to confident performance. Lessons are one-to-one, unhurried and shaped around each student.',
  aboutLead:
    'Odelia Chin is a piano teacher dedicated to helping students discover music at their own pace. This biography is placeholder copy — replace it with the teacher’s real story, training and background before launch.',
  aboutBody: [
    'Placeholder paragraph: describe the teacher’s musical journey — early training, formative teachers, and the moments that shaped a love of the piano. Two or three warm, specific sentences work best.',
    'Placeholder paragraph: describe the move into teaching and what the studio is like today. Mention the atmosphere of the lessons and the kinds of students welcomed, without inventing credentials or institutions.',
  ],
  philosophy: [
    {
      title: 'Every student is different',
      body: 'No fixed method. Lessons follow the student — their pace, their taste in music, and what they want from the instrument.',
    },
    {
      title: 'Solid foundations, gently laid',
      body: 'Technique, reading and rhythm are built carefully from the start, so confidence has something real to stand on.',
    },
    {
      title: 'Music before perfection',
      body: 'Playing should bring joy first. Accuracy and artistry grow out of pieces the student genuinely wants to play.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Contact details (placeholders — replace with real details)          */
/* ------------------------------------------------------------------ */

export const contact = {
  /**
   * Real email address when configured. While this is a placeholder
   * the site shows a clearly labelled placeholder instead of a
   * mailto link that goes nowhere.
   */
  email: 'hello@example-piano-studio.com',
  /** Set true only once `email` is a real, monitored mailbox */
  emailConfigured: false,
  phone: '+00 000 000 000',
  phoneConfigured: false,
  /**
   * Teaching location placeholder — replace with the real town /
   * district. Do not add city names for SEO that are not genuine.
   */
  location: 'Teaching location to be confirmed',
  serviceArea: 'In-person lessons at the studio; online lessons available.',
  hours: 'Lesson times to be confirmed',
};

/** mailto href built from the configured address, or null while the email is a placeholder */
export const enquiryEmailHref: string | null = contact.emailConfigured
  ? `mailto:${contact.email}?subject=${encodeURIComponent('Piano lesson enquiry — trial lesson')}`
  : null;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navigation: { groups: { label: string; links: NavLink[] }[]; main: NavLink[] } = {
  main: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Piano Lessons', href: '/piano-lessons' },
    { label: 'Children', href: '/children-piano-lessons' },
    { label: 'Adults', href: '/adult-piano-lessons' },
    { label: 'Contact', href: '/contact' },
  ],
  groups: [],
};

/* ------------------------------------------------------------------ */
/* Photographs — locally hosted source images with source credits      */
/* ------------------------------------------------------------------ */

/**
 * These are locally hosted copies of free Unsplash images, chosen for
 * an Asian / Southeast Asian visual context where available. Each
 * record keeps the photographer and public source page beside the
 * image path, so credits remain visible and easy to audit.
 */
export const images = {
  pianistPortrait: {
    src: '/images/young-artists.webp',
    alt: 'Grand piano in a warm wood-panelled music room with a delicate branch arrangement',
    cropPosition: 'center 38%',
    attribution: 'Project-provided image — photographer and source credit to be confirmed',
    sourceUrl: '/images/young-artists.webp',
  } as SiteImage,
  handsPlaying: {
    src: '/images/hands-playing.jpg',
    alt: 'Hands playing a grand piano in a dark, intimate setting',
    cropPosition: 'center',
    attribution: 'Photo by Claude Gabriel / Unsplash',
    sourceUrl: 'https://unsplash.com/photos/yvEVMyTzMO4',
  } as SiteImage,
  teacherStudent: {
    src: '/images/teacher-student.jpg',
    alt: 'A woman and young girl playing the piano together at home',
    cropPosition: 'center',
    attribution: 'Photo by Andrey K / Unsplash',
    sourceUrl: 'https://unsplash.com/photos/aOLDCqOEFDo',
  } as SiteImage,
  grandPianoInterior: {
    src: '/images/grand-piano-interior.jpg',
    alt: 'Close-up view of strings and hammers inside a grand piano',
    cropPosition: 'center',
    attribution: 'Photo by Steven Van Elk / Unsplash',
    sourceUrl: 'https://unsplash.com/photos/UYQcJG1TbiA',
  } as SiteImage,
  pianoPerformance: {
    src: '/images/piano-performance.jpg',
    alt: 'Asian pianist playing at an electronic keyboard in a softly lit venue',
    cropPosition: 'center 42%',
    attribution: 'Photo by Nguyễn Hiệp / Unsplash',
    sourceUrl: 'https://unsplash.com/photos/ozE0SPS2Msw',
  } as SiteImage,
  pianoDetail: {
    src: '/images/piano-detail.jpg',
    alt: 'Warm, shallow-focus close-up of black and white piano keys',
    cropPosition: 'center',
    attribution: 'Photo by Ebuen Clemente Jr / Unsplash',
    sourceUrl: 'https://unsplash.com/photos/H5Iw3Xz0vxM',
  } as SiteImage,
};

/* ------------------------------------------------------------------ */
/* Lesson descriptions                                                 */
/* ------------------------------------------------------------------ */

export const lessons = {
  general: {
    eyebrow: 'Piano Lessons',
    title: 'One-to-one lessons, shaped around you',
    lead: 'Weekly one-to-one lessons for all ages and levels. Whether you are sitting at a piano for the first time or returning after years away, lessons move at your pace.',
    approach: [
      {
        title: 'A plan for each student',
        body: 'Every student has their own goals — favourite pieces, graded exams, or simply playing for pleasure. The lesson plan reflects that, and is revisited as interests change.',
      },
      {
        title: 'Technique that serves music',
        body: 'Posture, hand position and healthy practice habits are taught from the first lesson, always in service of making a better sound rather than drills for their own sake.',
      },
      {
        title: 'Musicianship beyond the page',
        body: 'Listening, rhythm, theory and creativity are woven into lessons so students understand what they play — and can eventually play what they understand.',
      },
    ],
    details: [
      { label: 'Format', value: 'One-to-one weekly lessons, in person or online' },
      { label: 'Length', value: 'Typically 30, 45 or 60 minutes depending on age and level' },
      { label: 'Levels', value: 'Complete beginners through advanced students' },
      { label: 'What to bring', value: 'Just curiosity — a piano or keyboard at home to practise on' },
    ],
  },
  children: {
    eyebrow: "Children's Piano Lessons",
    title: 'A happy first meeting with music',
    lead: 'Lessons for children that feel like play with a purpose — games, songs, movement and small wins that build real skill without pressure.',
    ages: 'Approximate ages 5 to 12 (placeholder — adjust to actual studio policy)',
    points: [
      {
        title: 'Learning through play',
        body: 'Rhythm games, singing, movement and imagination come first. Reading music arrives naturally once curiosity is established.',
      },
      {
        title: 'Small pieces, real pride',
        body: 'Children leave the first lessons already playing something — short, satisfying pieces they can show the family the same day.',
      },
      {
        title: 'Parents in the loop',
        body: 'Clear practice notes after every lesson, and guidance on how to support practice at home without turning it into a battle.',
      },
      {
        title: 'No pressure, real progress',
        body: 'Exams and performances are offered, never imposed. Confidence is the goal; certificates can follow when it is right for the child.',
      },
    ],
    parentNote:
      'If you are wondering whether your child is ready, the simplest answer is a trial lesson — it is relaxed, informal and the best way to see if it clicks.',
  },
  adults: {
    eyebrow: 'Adult Piano Lessons',
    title: 'It is never too late to begin — or begin again',
    lead: 'Lessons for complete beginners and returning players. Adults bring focus and motivation; lessons bring structure, patience and music worth playing.',
    points: [
      {
        title: 'Absolute beginners welcome',
        body: 'No experience, no reading skills, no musical background required. Adults are often the fastest learners in the studio once they relax.',
      },
      {
        title: 'Returning to the piano',
        body: 'Picked it up as a child and set it down? Lessons rebuild technique carefully and steer quickly toward the repertoire you actually want to play.',
      },
      {
        title: 'Built around your schedule',
        body: 'Flexible lesson times that respect working life, and practice plans that make sense with fifteen minutes a day, not an hour.',
      },
      {
        title: 'The music you love',
        body: 'Classical, jazz-influenced arrangements, film music, or the songs you have always wanted to play — the repertoire is your choice.',
      },
    ],
    adultNote:
      'Many adult students say the hardest step was the first email. The trial lesson exists precisely to make that step easy — no commitment, no pressure.',
  },
};

/* ------------------------------------------------------------------ */
/* Per-route SEO metadata (unique title + description each)            */
/* ------------------------------------------------------------------ */

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: `${SITE_NAME} — Piano Lessons for Children and Adults`,
    description:
      'Independent piano teacher offering one-to-one lessons for children and adults of all levels. Warm, patient teaching in a calm studio. Enquire about a trial lesson.',
  },
  '/about': {
    title: `About the Teacher — ${SITE_NAME}`,
    description:
      'Meet the teacher behind the studio: a biography, teaching philosophy and the ideas that shape every piano lesson, for children and adults.',
  },
  '/piano-lessons': {
    title: `Piano Lessons — ${SITE_NAME}`,
    description:
      'One-to-one piano lessons for all ages and levels: teaching approach, lesson format, and what to expect from your first term of learning the piano.',
  },
  '/children-piano-lessons': {
    title: `Children's Piano Lessons — ${SITE_NAME}`,
    description:
      "Children's piano lessons built on play, small wins and confidence. What lessons look like for ages 5–12 and how parents can support practice at home.",
  },
  '/adult-piano-lessons': {
    title: `Adult Piano Lessons — ${SITE_NAME}`,
    description:
      'Piano lessons for adult beginners and returning learners. Flexible scheduling, patient teaching and repertoire you choose. Enquire about a trial lesson.',
  },
  '/contact': {
    title: `Contact & Trial Lesson — ${SITE_NAME}`,
    description:
      'Enquire about piano lessons or book a trial lesson. Contact details, teaching location and how to get started with a first, no-pressure conversation.',
  },
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footerNote = `${teacher.shortName} is an independent piano teacher. This site is a template in preparation — teacher details and copy are placeholders awaiting real content. Photography is sourced from Unsplash and credited at each image.`;
