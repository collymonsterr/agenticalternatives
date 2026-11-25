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

/** Homepage rows, in order, after "Top picks". A row can cover several sections: its four cards
 *  take turns from each, and it links to each section's page. */
export const SHELVES: { sections: string[]; title: string; sub: string }[] = [
  { sections: ['Dictation', 'Meeting notes'], title: 'Voice and transcription', sub: 'Talk instead of type, or record a call and get the transcript and summary.' },
  { sections: ['Video editing'], title: 'Video editing', sub: 'Cut, caption and export for social.' },
  { sections: ['Screen capture'], title: 'Screen recording and screenshots', sub: 'Capture, annotate and share your screen.' },
  { sections: ['Office and docs'], title: 'Office and docs', sub: 'Documents, spreadsheets, slides and PDFs.' },
];

export const HERO = { app: 'PhotoCraft', paid: 'Photoshop', alt: 'PhotoCraft editing The Great Wave, with the adjustments and layers panels open' };

/** Homepage "What do you want to replace?": the Adobe band, then groups by job (Colin's call, Nov 2026).
 *  Each job links to its category page and lists the paid apps it replaces; counts are unique free apps. */
export const ADOBE_SUITE = ['Photoshop', 'Lightroom', 'Illustrator', 'InDesign', 'Premiere Pro', 'After Effects'];
export const HOME_GROUPS: { title: string; sub: string; jobs: { label: string; section: string; brands: string[] }[] }[] = [
  { title: 'Voice and transcription', sub: 'Talk instead of type, record your calls, generate voices.', jobs: [
    { label: 'Dictation', section: 'Dictation', brands: ['Wispr Flow', 'Superwhisper'] },
    { label: 'Meeting notes', section: 'Meeting notes', brands: ['Granola', 'Otter'] },
    { label: 'AI voices', section: 'AI voice', brands: ['ElevenLabs'] },
  ] },
  { title: 'Video for social', sub: 'Quick edits, captions and clips.', jobs: [
    { label: 'Video editing', section: 'Video editing', brands: ['CapCut', 'Descript'] },
    { label: 'Clips from long videos', section: 'Video editing', brands: ['OpusClip'] },
  ] },
  { title: 'Screen capture', sub: 'Screenshots, recordings and demos.', jobs: [
    { label: 'Screenshots', section: 'Screen capture', brands: ['CleanShot X', 'Snagit'] },
    { label: 'Polished demos', section: 'Screen capture', brands: ['Screen Studio'] },
    { label: 'Share a recording', section: 'Screen capture', brands: ['Loom'] },
  ] },
  { title: 'Office and docs', sub: 'Documents, spreadsheets, slides and PDFs.', jobs: [
    { label: 'Office suite', section: 'Office and docs', brands: ['Word', 'Excel', 'PowerPoint'] },
    { label: 'PDFs', section: 'Office and docs', brands: ['Acrobat Pro'] },
    { label: 'Notes and wikis', section: 'Office and docs', brands: ['Notion'] },
    { label: 'Writing help and email', section: 'Office and docs', brands: ['Grammarly', 'Outlook'] },
  ] },
  { title: 'Design', sub: 'Interfaces, social graphics and layouts.', jobs: [
    { label: 'Interface design', section: 'Photo and design', brands: ['Figma'] },
    { label: 'Social graphics', section: 'Photo and design', brands: ['Canva'] },
  ] },
  { title: 'Mac and PC utilities', sub: 'The small apps you pay for.', jobs: [
    { label: 'Launchers', section: 'Mac and PC utilities', brands: ['Raycast'] },
    { label: 'Menu bar and mouse', section: 'Mac and PC utilities', brands: ['Bartender', 'Logitech Options+'] },
    { label: 'Disk and cleanup', section: 'Mac and PC utilities', brands: ['DaisyDisk', 'CleanMyMac'] },
  ] },
];

/** Homepage "Top picks": the strongest free swaps right now, in order. */
export const TOP_PICKS = [
  { app: 'PhotoCraft', line: "Photoshop's menus, shortcuts and panels, rebuilt for free." },
  { app: 'PdfCraft', line: 'Read, annotate and edit PDFs without an Acrobat subscription.' },
  { app: 'Handy', line: 'Hold a key, speak, and it types. Offline, on Mac, Windows and Linux.' },
  { app: 'WordCraft', line: 'A Word-style editor that opens your .docx files.' },
  { app: 'Meetily', line: 'Meeting notes without a bot joining the call, kept on your computer.' },
  { app: 'Concat', line: 'CapCut-style auto-captions and background removal, all on your device.' },
  { app: 'OpenScreen', line: 'Polished product demos with automatic zooms, like Screen Studio.' },
  { app: 'OpenLogi', line: "Set up your Logitech mouse without Logitech's account or tracking." },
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

/** Category page intros: the context, then a few places to start (Colin's request, Nov 2026). */
export const SECTION_INTROS: Record<string, { intro: string; start: { app: string; why: string }[] }> = {
  Dictation: {
    intro: "Wispr Flow and Superwhisper charge a monthly subscription to turn your voice into text. Open speech models such as Whisper and Parakeet now do the same job on your own computer, and a wave of free apps has been built around them. Most work the same way: hold a key, speak, and the words appear wherever you're typing.",
    start: [
      { app: 'Handy', why: 'The most established, with daily users on Mac, Windows and Linux. Start here.' },
      { app: 'OpenWhispr', why: 'If you want the choice of a local model or a cloud one.' },
      { app: 'inlaut', why: 'Offline menu-bar dictation for the Mac, tuned for English and German.' },
    ],
  },
  'Meeting notes': {
    intro: "Granola, Otter and Fireflies made AI meeting notes mainstream, but they charge monthly and send your calls to the cloud. The free alternatives here record your microphone and system audio directly, so no bot joins the call, and most transcribe on your own computer, so the recording never leaves it.",
    start: [
      { app: 'Meetily', why: 'The best known, and one of the few that also runs on Windows and Linux.' },
      { app: 'Minutes', why: 'Saves notes as Markdown files that Claude Code and other AI tools can search.' },
      { app: 'Anarlog (ex-Hyprnote)', why: 'Granola-style notes for the Mac: your own notes merged with the transcript.' },
    ],
  },
  'Video editing': {
    intro: "CapCut, Premiere Pro and Descript cover everything from TikToks to feature edits, at a monthly price. The free apps here range from quick social-video editors with built-in AI captions and voices to from-scratch rebuilds of Premiere and After Effects.",
    start: [
      { app: 'Concat', why: 'Captions, AI voices and background removal on every platform, phones included.' },
      { app: 'OpenCut', why: 'The best-known open-source CapCut alternative, in your browser.' },
      { app: 'FilmCraft', why: 'Premiere-style timeline editing from the ArtCraft suite.' },
    ],
  },
  'Screen capture': {
    intro: "Screen Studio, CleanShot X and Loom are some of the best-loved paid tools on the Mac. Their free counterparts here cover polished demo videos with automatic zooms, everyday screenshots with annotations, and Loom-style recordings you can share with a link.",
    start: [
      { app: 'OpenScreen', why: 'Polished demo videos with automatic zooms, on Mac, Windows and Linux.' },
      { app: 'Capso', why: 'Native Mac screenshots and recordings, in the style of CleanShot X.' },
      { app: 'Cap', why: 'Loom-style recordings you can share straight away, on Mac and Windows.' },
    ],
  },
  'Photo and design': {
    intro: "Adobe, Figma and Canva subscriptions add up quickly. This is where AI-built software has moved fastest: the ArtCraft suite rebuilt Photoshop, Lightroom, Illustrator and InDesign in a matter of weeks, and a new kind of design tool lets AI agents work on the canvas alongside you.",
    start: [
      { app: 'PhotoCraft', why: "Photoshop's layout, rebuilt. Reviewers found everyday edits worked." },
      { app: 'Compositor', why: "A native Mac photo editor, if you'd rather not run a cross-platform app." },
      { app: 'OpenPencil', why: "A Figma-style editor that opens and saves Figma's own .fig files." },
    ],
  },
  'Office and docs': {
    intro: "Microsoft 365, Acrobat Pro and Notion are some of the most common software subscriptions. The free apps here include from-scratch rebuilds of Word, Excel, PowerPoint and Acrobat, plus Notion-style notebooks that keep your notes on your own computer.",
    start: [
      { app: 'WordCraft', why: 'Opens .docx files in a Word-style layout.' },
      { app: 'PdfCraft', why: 'Read, annotate and edit PDFs in an Acrobat-style app.' },
      { app: 'Thought Desk', why: 'A fast, private Notion-style notebook.' },
    ],
  },
  'Mac and PC utilities': {
    intro: "Small utilities like Raycast, Bartender and DaisyDisk charge a fee or a subscription for a single job. These free versions do the same jobs, and several come from developers who built them for themselves first.",
    start: [
      { app: 'OpenLogi', why: "Set up your Logitech mouse without Logitech's account or tracking." },
      { app: 'holzBar', why: 'A tidy, customisable menu bar, building on the popular Ice.' },
      { app: 'OpenDisk', why: "See what's filling your drive in seconds." },
    ],
  },
  'AI voice': {
    intro: "ElevenLabs set the standard for realistic AI voices and voice cloning, on a subscription. These free studios run open voice models on your own computer, so your recordings and cloned voices stay private.",
    start: [
      { app: 'Voicebox', why: 'An all-in-one studio for cloning voices and generating speech.' },
      { app: 'VoiceStudio', why: 'Adds dubbing and audiobook creation, in hundreds of languages.' },
    ],
  },
  'Business and productivity': {
    intro: "Jira, Trello, Linear, Todoist and Typeform all charge more as your team grows. The free alternatives here can run on your own server, and several are built so AI agents can pick up tasks alongside people.",
    start: [
      { app: 'Paca', why: 'A Jira and Trello-style board, free for good and run as a non-profit.' },
      { app: "It's a Plan", why: 'Linear-style issue tracking you host yourself.' },
      { app: 'OpenForm', why: 'Typeform-style forms, one question at a time.' },
    ],
  },
  'Pro tools': {
    intro: "AutoCAD and Pro Tools are expensive, specialist software. The ArtCraft suite has started rebuilding them from scratch. They're early, but they show how far AI-built software is already reaching.",
    start: [],
  },
};
