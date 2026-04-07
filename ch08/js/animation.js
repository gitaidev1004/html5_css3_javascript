/* js/animation.js — 스크롤 등장 + 패럴랙스 + 스킬 바 */

// ── 스크롤 등장 애니메이션 (IntersectionObserver) ──
function observeReveal() {
const io = new IntersectionObserver(entries => {
entries.forEach(e => {
if (e.isIntersecting) {
e.target.classList.add('visible');
io.unobserve(e.target);
}
});
}, { threshold: 0.12 });
document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el));
}

// ── 스킬 바 애니메이션 ──
const skillObserver = new IntersectionObserver(entries => {
entries.forEach(e => {
if (!e.isIntersecting) return;
e.target.querySelectorAll('.skill-bar__fill').forEach(bar => {
bar.style.width = bar.dataset.level + '%';
});
skillObserver.unobserve(e.target);
});
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

// ── 패럴랙스 스크롤링 ──
// prefers-reduced-motion 접근성 대응
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
const heroBg = document.querySelector('.hero__bg');
window.addEventListener('scroll', () => {
if (!heroBg) return;
const y = window.scrollY;
heroBg.style.transform = `translateY(${y * 0.4}px)`;
}, { passive: true });
}

// ── 섹션 진입 카운터 애니메이션 ──
function animateCounter(el, target, duration = 1500) {
const start = Date.now();
const tick  = () => {
const elapsed = Date.now() - start;
const progress = Math.min(elapsed / duration, 1);
const ease = 1 - Math.pow(1 - progress, 3);
el.textContent = Math.round(target * ease).toLocaleString();
if (progress < 1) requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver(entries => {
entries.forEach(e => {
if (!e.isIntersecting) return;
e.target.querySelectorAll('[data-count]').forEach(el => {
animateCounter(el, parseInt(el.dataset.count));
});
statObserver.unobserve(e.target);
});
}, { threshold: 0.4 });

// 초기 실행
observeReveal();
document.querySelectorAll('[data-count]').forEach(el => statObserver.observe(el.closest('section') || el));