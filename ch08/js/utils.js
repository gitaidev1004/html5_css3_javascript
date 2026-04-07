/**
 * js/utils.js — 공통 유틸리티 함수
 * 8.3 CSS 스타일링 / 8.4 JavaScript 기능 구현
 */

'use strict';

/* ── 디바운스: 연속 호출 중 마지막만 실행 ── */
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

/* ── 쓰로틀: 지정 시간 내 최대 1번 실행 ── */
function throttle(fn, interval) {
    let lastTime = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastTime >= interval) {
            lastTime = now;
            return fn.apply(this, args);
        }
    };
}

/* ── 요소 선택 단축 ── */
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

/* ── 클래스 토글 헬퍼 ── */
function toggleClass(el, cls, force) {
    if (!el) return;
    el.classList.toggle(cls, force);
}

/* ── localStorage 안전 읽기/쓰기 ── */
const storage = {
    get(key, fallback = null) {
        try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
        catch { return fallback; }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; }
        catch { return false; }
    },
    remove(key) { localStorage.removeItem(key); }
};

/* ── 토스트 알림 ── */
function showToast(msg, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = msg;
    toast.style.cssText = `
        position:fixed; bottom:24px; right:24px; z-index:9999;
        background:${type==='success'?'#27ae60':type==='error'?'#e74c3c':'#2c3e50'};
        color:#fff; padding:12px 20px; border-radius:8px;
        font-size:14px; box-shadow:0 4px 16px rgba(0,0,0,.3);
        animation:slideInUp .3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity .3s';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/* ── 날짜 포맷 ── */
function formatDate(date = new Date()) {
    const d = date instanceof Date ? date : new Date(date);
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
}

/* ── 숫자 통화 포맷 ── */
function formatCurrency(amount) {
    return new Intl.NumberFormat('ko-KR', { style:'currency', currency:'KRW' }).format(amount);
}
