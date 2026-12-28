import { getCollection } from 'astro:content';
import { localePrefix, locales, ui } from '../i18n/ui';

export async function GET({ site }: { site?: URL }) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const origin = site?.origin ?? 'https://lucasgab2230.github.io';
  const entries = (await getCollection('cheatsheets')).filter((e) => e.data.locale === 'pt');
  const paths = [
    ...locales.map((l) => `${base}${localePrefix(l)}`),
    ...locales.map((l) => `${base}${localePrefix(l)}${ui[l].interviewPath}`),
    ...entries.flatMap((e) =>
      locales.map((l) => `${base}${localePrefix(l)}cheatsheets/${e.data.slug}/`),
    ),
  ];
  const urls = paths
    .map((p) => `  <url><loc>${new URL(p, origin).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
