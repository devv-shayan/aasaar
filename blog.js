// AASAAR blog pages: the landing page's entrance, added only once this script runs.
document.documentElement.classList.add('js');

// Remember where this visit began, so a waitlist sign-up on the home page can say which page
// and which link brought it. Same code as in main.js; keep the two in step.
rememberVisit();
function rememberVisit() {
  try {
    if (sessionStorage.getItem('aasaar.visit')) return;
    const q = new URLSearchParams(location.search);
    const from = document.referrer ? new URL(document.referrer).host : '';
    sessionStorage.setItem('aasaar.visit', JSON.stringify({
      landing: location.pathname,
      referrer: from === location.host ? '' : from,
      ref: q.get('ref') || q.get('utm_source') || '',
    }));
  } catch { /* storage blocked: sign-ups still work, just without this */ }
}

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px' });

['.blog-head > *', '.post-link', '.post-head > div > *', '.post-head img', '.toc', '.prose > *', '.tiles img', '.cta > *'].forEach((sel) => {
  document.querySelectorAll(sel).forEach((el, n) => {
    el.classList.add('reveal');
    if (sel !== '.prose > *') el.style.setProperty('--d', `${Math.min(n, 6) * 70}ms`);
    seen.observe(el);
  });
});
document.querySelectorAll('mark').forEach((el) => seen.observe(el));
