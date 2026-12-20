const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');
function closeMenu() {
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','Open navigation');
  nav.classList.remove('open');
}
menu.addEventListener('click', () => {
  const wasOpen = menu.getAttribute('aria-expanded') === 'true';
  if (wasOpen) closeMenu();
  else { menu.setAttribute('aria-expanded','true'); menu.setAttribute('aria-label','Close navigation'); nav.classList.add('open'); }
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu(); });
if ('IntersectionObserver' in window) {
  const sections = [...nav.querySelectorAll('a')].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin:'-18% 0px -45% 0px' });
  sections.forEach(section => observer.observe(section));
}

// The stack selector describes each technology in the context of Shreya's work.
const stackDetails = {
  java: ['Java 17', 'Enterprise backend development and application modernization.'],
  spring: ['Spring Boot & Spring Batch', 'REST services, batch workflows and business-rule processing.'],
  aws: ['Amazon Web Services', 'Cloud services using S3, Lambda, Step Functions, ECS and RDS.'],
  microservices: ['Microservices', 'Backend service design and integration across enterprise applications.'],
  postgres: ['PostgreSQL', 'Relational data persistence, queries and batch processing.'],
  graphql: ['GraphQL', 'Enterprise API integrations and Supergraph migration.']
};
const techButtons = document.querySelectorAll('.stack-tech');
const stackDetail = document.querySelector('.stack-detail');
techButtons.forEach(button => button.addEventListener('click', () => {
  const detail = stackDetails[button.dataset.tech];
  if (!detail || !stackDetail) return;
  techButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('active-tech', active);
    item.setAttribute('aria-pressed', String(active));
  });
  stackDetail.querySelector('strong').textContent = detail[0];
  stackDetail.querySelector('span').textContent = detail[1];
}));
const copyCode = document.querySelector('.copy-code');
copyCode?.addEventListener('click', async () => {
  try {
    const code = [...document.querySelectorAll('.code-line')].map(line => line.textContent).join('\n');
    await navigator.clipboard.writeText(code);
    copyCode.textContent = 'Copied ✓';
    copyCode.setAttribute('aria-label', 'Java profile copied');
    window.setTimeout(() => {
      copyCode.innerHTML = 'Copy <span aria-hidden="true">⧉</span>';
      copyCode.setAttribute('aria-label', 'Copy Java profile');
    }, 1800);
  } catch {
    copyCode.textContent = 'Select code to copy';
  }
});
