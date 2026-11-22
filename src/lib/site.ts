// Site-wide settings and homepage curation. Edit here, not in templates.
export const SITE = {
  name: 'agenticalternatives.to',
  // Temporary address until a domain is bought; change here and in astro.config.mjs.
  url: 'https://agenticalternatives.pages.dev',
  tagline: 'Free, open-source apps that replace the software you pay for.',
  suggestUrl: 'https://github.com/collymonsterr/agenticalternatives/issues/new?template=suggest-app.yml',
  correctionUrl: (slug: string) =>
    `https://github.com/collymonsterr/agenticalternatives/issues/new?template=correction.yml&title=${encodeURIComponent('Correction: ' + slug)}`,
};

export const sectionSlug = (name: string) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Order and wording of the logo wall and category pages. */
export const SECTIONS = [
  { name: 'Photo and design', sub: 'edit, draw, lay out', nav: 'Photo & design' },
  { name: 'Office and docs', sub: 'write, calculate, present', nav: 'Office' },
  { name: 'Dictation', sub: 'speech to text', nav: 'Dictation' },
  { name: 'Meeting notes', sub: 'AI transcription', nav: 'Meeting notes' },
  { name: 'Video editing', sub: 'edit and caption', nav: 'Video' },
  { name: 'Screen capture', sub: 'record and screenshot', nav: 'Screen capture' },
  { name: 'Mac and PC utilities', sub: 'the small apps you pay for', nav: 'Utilities' },
  { name: 'AI voice', sub: 'text to speech', nav: 'AI voice' },
  { name: 'Business and productivity', sub: 'plan, track, schedule', nav: 'Productivity' },
  { name: 'Pro tools', sub: 'CAD, audio, APIs', nav: 'Pro tools' },
];

export const NAV = ['Dictation', 'Meeting notes', 'Video editing', 'Screen capture', 'Photo and design', 'Office and docs'];

/** Homepage rows, in order (Colin's call: these come before "Worth a look"). */
export const SHELVES = [
  { section: 'Dictation', title: 'Dictation: speech to text', sub: 'Talk instead of type, in any app.' },
  { section: 'Meeting notes', title: 'Meeting notes and AI transcription', sub: 'Record a call, get the transcript and the summary.' },
  { section: 'Video editing', title: 'Video editing', sub: 'Cut, caption and export for social.' },
  { section: 'Screen capture', title: 'Screen recording and screenshots', sub: 'Capture, annotate and share your screen.' },
  { section: 'Office and docs', title: 'Office and docs', sub: 'Documents, spreadsheets, slides and PDFs.' },
];

export const HERO = { app: 'PhotoCraft', paid: 'Photoshop', alt: 'PhotoCraft editing The Great Wave, with the adjustments and layers panels open' };

export const WORTH_A_LOOK = [
  { app: 'OpenLogi', line: 'A free, open-source replacement for Logitech’s device settings app.' },
  { app: 'SuperCmd v1', line: 'A launcher and command bar for the Mac. Version 1 is open source; later versions are paid.' },
  { app: 'Meetily', line: 'Meeting transcripts and summaries that stay on your own computer.' },
  { app: 'Handy', line: 'Speak into any text field. Free, and runs offline.' },
];

export const STORY_STRIP = ['FilmCraft', 'LightCraft', 'WordCraft', 'PdfCraft'];

/** Older, non-AI-built options shown in a labelled box (brief section 1). */
export const ESTABLISHED: Record<string, { name: string; url: string }[]> = {
  Photoshop: [
    { name: 'GIMP', url: 'https://www.gimp.org/' },
    { name: 'Krita', url: 'https://krita.org/' },
    { name: 'Photopea', url: 'https://www.photopea.com/' },
  ],
  Illustrator: [{ name: 'Inkscape', url: 'https://inkscape.org/' }],
  Lightroom: [{ name: 'darktable', url: 'https://www.darktable.org/' }, { name: 'RawTherapee', url: 'https://rawtherapee.com/' }],
  'Premiere Pro': [{ name: 'Kdenlive', url: 'https://kdenlive.org/' }, { name: 'Shotcut', url: 'https://shotcut.org/' }],
  Word: [{ name: 'LibreOffice Writer', url: 'https://www.libreoffice.org/' }],
  Excel: [{ name: 'LibreOffice Calc', url: 'https://www.libreoffice.org/' }],
  PowerPoint: [{ name: 'LibreOffice Impress', url: 'https://www.libreoffice.org/' }],
  'Screen Studio': [{ name: 'OBS Studio', url: 'https://obsproject.com/' }],
  Loom: [{ name: 'OBS Studio', url: 'https://obsproject.com/' }],
  Figma: [{ name: 'Penpot', url: 'https://penpot.app/' }],
};
