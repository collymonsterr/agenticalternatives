// Shared helpers for scripts and the site. Keep in step with src/lib/data.ts.
export function slugify(name) {
  return String(name)
    .replace(/\(.*?\)/g, '')
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Slugs for a list of names; names that clash once brackets are dropped keep the bracketed part. */
export function assignSlugs(names) {
  const base = names.map(slugify);
  const count = base.reduce((m, s) => m.set(s, (m.get(s) || 0) + 1), new Map());
  return names.map((n, i) => (count.get(base[i]) > 1 && /\(.*\)/.test(n) ? slugify(n.replace(/[()]/g, ' ')) : base[i]));
}
