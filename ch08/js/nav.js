/* js/nav.js — 내비게이션 전체 기능 */

(function() {
const header    = document.getElementById('site-header');
const hamburger = document.getElementById('hamburger');
const nav       = document.querySelector('.header__nav');
const navLinks  = document.querySelectorAll('.header__nav a');
const themeBtn  = document.getElementById('themeToggle');

// ── 햄버거 메뉴 토글 ──
hamburger?.addEventListener('click', () => {
const isOpen = nav.classList.toggle('open');
hamburger.setAttribute('aria-expanded', isOpen);
hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
document.body.style.overflow = isOpen ? 'hidden' : '';
});

// 링크 클릭 시 메뉴 닫기
navLinks.forEach(link => {
link.addEventListener('click', () => {
nav.classList.remove('open');
hamburger?.setAttribute('aria-expanded', 'false');
document.body.style.overflow = '';
});
});

// 외부 클릭 시 닫기
document.addEventListener('click', e => {
if (!header.contains(e.target)) {
nav.classList.remove('open');
hamburger?.setAttribute('aria-expanded', 'false');
document.body.style.overflow = '';
}
});

// ── 스크롤 시 헤더 스타일 변경 ──
const handleScroll = () => {
header.classList.toggle('scrolled', window.scrollY > 50);
};
window.addEventListener('scroll', handleScroll, { passive: true });

// ── 현재 섹션 활성 링크 ──
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver(entries => {
entries.forEach(e => {
if (e.isIntersecting) {
navLinks.forEach(link => {
link.classList.toggle('active',
link.getAttribute('href') === '#' + e.target.id);
});
}
});
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
sections.forEach(s => observer.observe(s));

// ── 다크 모드 ──
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

themeBtn?.addEventListener('click', () => {
const current = document.documentElement.dataset.theme;
const next    = current === 'dark' ? 'light' : 'dark';
applyTheme(next);
localStorage.setItem('theme', next);
});

function applyTheme(theme) {
document.documentElement.dataset.theme = theme;
const icon = themeBtn?.querySelector('i');
if (icon) {
icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}
themeBtn?.setAttribute('aria-pressed', theme === 'dark');
}

// ── 스무스 스크롤 + 맨 위로 FAB ──
const fabTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
if (fabTop) fabTop.hidden = window.scrollY < 400;
}, { passive: true });
fabTop?.addEventListener('click', () =>
window.scrollTo({ top: 0, behavior: 'smooth' })
);
})();