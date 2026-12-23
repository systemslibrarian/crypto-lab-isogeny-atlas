import { it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

/**
 * The shared page layout: hero, exhibit strip, the exhibits, then — after
 * <main>, in the same content column — Further reading, Related demos and the
 * verse as the last thing on the page.
 */
const html = readFileSync('index.html', 'utf8');
const at = (needle: string): number => {
  const i = html.indexOf(needle);
  expect(i, `${needle} is in index.html`).toBeGreaterThanOrEqual(0);
  return i;
};

it('puts the exhibit strip right after the hero, with a link to every exhibit', () => {
  const heroEnd = at('</header>\n\n      <!-- Exhibit strip');
  const strip = at('<nav class="exhibit-strip" aria-label="Exhibits">');
  expect(strip).toBeGreaterThan(heroEnd);
  const stripHtml = html.slice(strip, html.indexOf('</nav>', strip));
  const links = [...stripHtml.matchAll(/<a class="exhibit-strip-item" href="#([^"]+)">(.*?)<\/a>/g)];
  expect(links.map((m) => m[1])).toEqual(['exhibit-1', 'exhibit-2', 'exhibit-3']);
  links.forEach((m, i) => {
    // The two-digit number is hidden from screen readers, so each link is
    // named by its exhibit's title alone.
    expect(m[2]).toContain(
      `<span class="exhibit-strip-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>`,
    );
    expect(html).toContain(`id="${m[1]}"`);
  });
  // The first exhibit follows the strip directly: the first section after it.
  const first = at('<section class="card" id="exhibit-1"');
  expect(first).toBeGreaterThan(strip);
  expect(html.slice(strip, first)).not.toContain('<section');
});

it('ends the page with Further reading, Related demos and the verse, after <main>', () => {
  const column = at('<div class="page-column">');
  const main = at('<main id="app">');
  const mainEnd = at('</main>');
  const reading = at('<section id="further-reading"');
  const related = at('<nav class="related-demos"');
  const footer = at('<footer class="scripture-footer">');
  expect(column).toBeLessThan(main);
  expect(mainEnd).toBeLessThan(reading);
  expect(reading).toBeLessThan(related);
  expect(related).toBeLessThan(footer);
  const footerHtml = html.slice(footer, html.indexOf('</footer>', footer));
  expect(footerHtml).toContain(
    '<p>So whether you eat or drink or whatever you do, do it all for the glory of God. — 1 Corinthians 10:31</p>',
  );
  // Nothing visible after the footer but the column's own closing tag.
  const after = html.slice(html.indexOf('</footer>', footer) + '</footer>'.length);
  expect(after.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<\/(div|body|html)>/g, '').trim()).toBe('');
});
