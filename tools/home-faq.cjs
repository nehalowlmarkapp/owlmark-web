// The home page's "Questions parents ask" as FAQPage data. It is read from the visible questions, so the two can never differ.
// mkstate.cjs writes it into public/index.html, and build-site.cjs does it again before every deploy. Do not edit the block by hand.
const dec = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const text = h => dec(h.replace(/<\/p>\s*<p>/g, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
module.exports = html => {
  const sec = html.slice(html.indexOf('<div class="faq">')), box = sec.slice(0, sec.indexOf('</section>'));
  const qa = [...box.matchAll(/<details><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(m => [text(m[1]), text(m[2])]);
  if (qa.length < 5) throw new Error('home-faq: the questions were not found in index.html');
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const tag = `<script type="application/ld+json" id="faqld">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`, re = /<script type="application\/ld\+json" id="faqld">[\s\S]*?<\/script>/;
  return re.test(html) ? html.replace(re, () => tag) : html.replace('</head>', () => tag + '\n</head>');
};
