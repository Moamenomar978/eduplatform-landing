
// Lang toggle
function toggleLang(){
  const html = document.documentElement;
  const isAr = html.getAttribute('data-lang') === 'ar';
  html.setAttribute('data-lang', isAr ? 'en' : 'ar');
  html.setAttribute('dir', isAr ? 'ltr' : 'rtl');
  html.setAttribute('lang', isAr ? 'en' : 'ar');
}

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in'); });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Smooth hover on steps
document.querySelectorAll('.step').forEach(s => {
  s.addEventListener('mouseenter', () => s.querySelector('.step-n').style.color = 'var(--accent)');
  s.addEventListener('mouseleave', () => s.querySelector('.step-n').style.color = 'var(--line)');
});