/**
 * js/main.js — 진입점 초기화
 * 8.4 JavaScript 기능 구현
 * 모든 JS 파일이 defer로 로드된 후 DOM 준비 완료 시 실행
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ── 스킬 데이터 렌더링 ── */
    renderSkills();

    /* ── 프로젝트 카드 렌더링 ── */
    renderProjects('all');

    /* ── 스크롤 등장 애니메이션 초기 실행 ── */
    observeReveal();

    /* ── 맨 위로 FAB ── */
    const fabTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (fabTop) fabTop.hidden = window.scrollY < 400;
    }, { passive: true });
    fabTop?.addEventListener('click', () =>
        window.scrollTo({ top: 0, behavior: 'smooth' })
    );

    /* ── 테마: 저장된 값 복원 ── */
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.dataset.theme = savedTheme;
        const icon = document.querySelector('#themeToggle i');
        if (icon) icon.className = savedTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    console.log('🚀 포트폴리오 초기화 완료');
});
