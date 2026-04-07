/* ============================================================
   Chapter 7 - Section 7.5
   ============================================================ */

/* ------------------------------------------------------------ */

**localStorage·sessionStorage·Cookie 비교·JSON 저장·Storage 유틸리티·storage 이벤트** /* ── localStorage 기본 API ── */

// 저장

localStorage.setItem('theme', 'dark');

localStorage.setItem('lang', 'ko');

// 읽기

const theme = localStorage.getItem('theme'); // 'dark'

const lang = localStorage.getItem('unknown'); // null (없으면 null)

// 삭제

localStorage.removeItem('lang');

// 전체 삭제

localStorage.clear();

// 개수 및 키 목록

localStorage.length; // 저장된 항목 수

localStorage.key(0); // 0번째 키 이름

/* ── 객체·배열 저장 (JSON 직렬화) ── */

const user = { name: '홍길동', age: 28, prefs: { dark: true } };

// 저장: JSON.stringify 필수

localStorage.setItem('user', JSON.stringify(user));

// 읽기: JSON.parse + 안전 파싱

function getStorageItem(key, defaultValue = null) {

  try { const item = localStorage.getItem(key); return item ? JSON.parse(item) : defaultValue; } catch { return defaultValue; }

}

const savedUser = getStorageItem('user', {});

console.log(savedUser.name); // '홍길동'

/* ── localStorage 유틸리티 클래스 ── */

class Storage {

  static get(key, defaultValue = null) { try { const item = localStorage.getItem(key); return item !== null ? JSON.parse(item) : defaultValue; } catch { return defaultValue; } }
static set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { console.error('저장 실패:', e); // QuotaExceededError return false; } }
static remove(key) { localStorage.removeItem(key); }
static clear() { localStorage.clear(); }
static has(key) { return localStorage.getItem(key) !== null; }
static keys() { return Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i)); }

}

// 사용

Storage.set('settings', { theme: 'dark', lang: 'ko', fontSize: 16 });

const settings = Storage.get('settings', { theme: 'light', lang: 'ko' });

/* ── storage 이벤트: 다른 탭/창 간 동기화 ── */

window.addEventListener('storage', function(event) {

  console.log('변경된 키:', event.key); console.log('이전 값:', event.oldValue); console.log('새로운 값:', event.newValue); console.log('출처 URL:', event.url); // 주의: 변경한 탭 자신에게는 발생하지 않음 if (event.key === 'theme') { applyTheme(JSON.parse(event.newValue)); }

});

/* ── sessionStorage ── */

// API는 localStorage와 동일, 탭/창 닫으면 자동 삭제

sessionStorage.setItem('formDraft', JSON.stringify({ title: '임시 저장' }));

const draft = JSON.parse(sessionStorage.getItem('formDraft') || 'null');

/* ── IndexedDB: 대용량 구조화 데이터 저장 ── */

// localStorage 한계(5MB) 초과 시 사용

// idb 라이브러리 활용 (npm install idb)

/*

import { openDB } from 'idb';

const db = await openDB('MyDB', 1, {

  upgrade(db) { db.createObjectStore('users', { keyPath: 'id' }); }

});

await db.put('users', { id: 1, name: '홍길동' });

const user = await db.get('users', 1);

*/


/* ============================================================
   fetch API --- options·Response 메서드·AbortController·파일 업로드
   ============================================================ */

/* ── fetch API 기본 ── */

// GET 요청 (기본)

fetch('https://api.example.com/users')

  .then(res => { console.log(res.status); // 200 console.log(res.ok); // true (200-299) console.log(res.headers.get('Content-Type')); // 'application/json' return res.json(); // body를 JSON으로 파싱 (Promise 반환) >}) .then(data => console.log(data)) .catch(err => console.error('네트워크 오류:', err));

// fetch는 HTTP 에러(4xx·5xx)를 reject하지 않음!

// res.ok 또는 res.status로 직접 확인해야 함

async function safeFetch(url, options) {

  const res = await fetch(url, options); if (!res.ok) { const error = await res.text();
throw new Error(`HTTP ${res.status}: ${error}`); } return res;

}

/* ── fetch options 전체 ── */

const response = await fetch('/api/users', {

  method: 'POST', // GET(기본)·POST·PUT·PATCH·DELETE
headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}`, 'X-Custom-Header': 'value' >}, body: JSON.stringify({ name: '홍길동', age: 28 }), // body는 POST·PUT·PATCH에만 사용. GET·HEAD에는 사용 불가. mode: 'cors', // same-origin | cors | no-cors credentials: 'include', // omit(기본) | same-origin | include // credentials:'include'로 쿠키·인증 헤더 전송 cache: 'no-cache', // default | no-store | reload | no-cache
  | force-cache
redirect: 'follow', // follow(기본) | manual | error signal: abortController.signal, // AbortController 취소 신호 keepalive: false, // 페이지 닫힌 후에도 요청 계속 priority: 'high', // high | low | auto (Chromium 한정)

});

/* ── Response 객체 주요 메서드 ── */

const res = await fetch('/api/data');

res.json(); // JSON → JS 객체 (Promise)

res.text(); // 텍스트 문자열 (Promise)

res.blob(); // Blob (이미지·파일 다운로드)

res.arrayBuffer();// ArrayBuffer (바이너리 데이터)

res.formData(); // FormData (multipart 응답)

res.body; // ReadableStream (스트리밍 처리)

/* ── 요청 취소 (AbortController) ── */

const controller = new AbortController();

const fetchPromise = fetch('/api/heavy-data', {

  signal: controller.signal

});

// 3초 후 자동 취소 (타임아웃 구현)

setTimeout(() => controller.abort(), 3000);

try {

  const data = await fetchPromise; console.log(data);

} catch (err) {

  if (err.name === 'AbortError') { console.log('요청이 취소되었습니다.'); } else { throw err; }

}

// 사용자가 다른 검색어 입력 시 이전 요청 취소

let currentController;

async function searchWithCancel(query) {

  currentController?.abort(); // 이전 요청 취소
currentController = new AbortController(); const res = await fetch(`/api/search?q=${query}`, { signal: currentController.signal >}); return res.json();

}

/* ── 파일 업로드 (FormData) ── */

async function uploadFile(fileInput) {

  const formData = new FormData(); formData.append('file', fileInput.files[0]); formData.append('title', '프로필 이미지'); formData.append('userId', '1'); const res = await fetch('/api/upload', { method: 'POST', body: formData, // Content-Type 헤더 설정 금지 --- 브라우저가 boundary 자동 설정 >}); return res.json();

}


/* ============================================================
   ApiClient 클래스·스트리밍·URL API·History API·Clipboard API
   ============================================================ */

/* ── REST API 클라이언트 클래스 ── */

class ApiClient {

  constructor(baseUrl, defaultHeaders = {}) { this.baseUrl = baseUrl;
this.defaultHeaders = { 'Content-Type': 'application/json', ...defaultHeaders >}; } // 토큰 설정 (로그인 후 호출) setToken(token) { this.defaultHeaders['Authorization'] = `Bearer ${token}`; }
clearToken() { delete this.defaultHeaders['Authorization']; }
async request(method, endpoint, { body, params, headers } = {}) { let url = `${this.baseUrl}${endpoint}`; // 쿼리 파라미터 추가 if (params) { const query = new URLSearchParams( Object.entries(params).filter(([, v]) => v != null) >);
url += `?${query}`; } const controller = new AbortController(); const timeoutId = setTimeout(() => controller.abort(), 10000); // 10초 타임아웃 try { const res = await fetch(url, { method, headers: { ...this.defaultHeaders, ...headers }, body: body ? JSON.stringify(body) : undefined, signal: controller.signal, credentials: 'include', >});
clearTimeout(timeoutId); if (!res.ok) { const errorData = await res.json().catch(() => ({ message: res.statusText }));
throw Object.assign(new Error(errorData.message), { status: res.status, errorData >}); } if (res.status === 204) return null; // No Content return res.json(); } catch (err) { if (err.name === 'AbortError') throw new Error('요청 시간 초과
  (10초)');
throw err; } } // CRUD 메서드 get(endpoint, options = {}) { return this.request('GET', endpoint, options); }
post(endpoint, body, options = {}) { return this.request('POST', endpoint, { ...options, body }); }
put(endpoint, body, options = {}) { return this.request('PUT', endpoint, { ...options, body }); }
patch(endpoint, body, options = {}) { return
  this.request('PATCH', endpoint, { ...options, body }); }
delete(endpoint, options = {}) { return this.request('DELETE', endpoint, options); }

}

// 사용 예시

const api = new ApiClient('https://jsonplaceholder.typicode.com');

// 게시글 목록 (페이지네이션)

const posts = await api.get('/posts', { params: { _page: 1, _limit: 10 } });

// 게시글 생성

const newPost = await api.post('/posts', { title: '제목', body: '내용', userId: 1 });

// 게시글 수정

const updated = await api.patch('/posts/1', { title: '수정된 제목' });

// 게시글 삭제

await api.delete('/posts/1');

/* ── 스트리밍 응답 처리 (SSE·대용량 데이터) ── */

async function streamingFetch(url) {

  const res = await fetch(url); const reader = res.body.getReader(); const decoder= new TextDecoder('utf-8'); let buffer = ''; const outputEl = document.getElementById('stream-output'); while (true) { const { done, value } = await reader.read(); if (done) break;
buffer += decoder.decode(value, { stream: true }); // 완성된 줄 단위로 처리 const lines = buffer.split('\n');
buffer = lines.pop(); // 마지막 불완전 줄 보존 lines.forEach(line => { if (line.trim()) { outputEl.textContent += line + '\n';
outputEl.scrollTop = outputEl.scrollHeight; } }); }

}

/* ── URL API ── */

const url = new URL('https://api.example.com/posts?page=1&limit=10#section1');

url.protocol; // 'https:'

url.hostname; // 'api.example.com'

url.pathname; // '/posts'

url.searchParams.get('page'); // '1'

url.searchParams.set('page', '2'); // 수정

url.searchParams.append('sort', 'date'); // 추가

url.searchParams.delete('limit'); // 삭제

url.toString(); // 'https://api.example.com/posts?page=2&sort=date#section1'

/* ── History API ── */

// 브라우저 뒤로가기 없이 URL 변경 (SPA 라우팅)

history.pushState({ page: 'posts' }, '게시글', '/posts');

history.replaceState({ page: 'home' }, '홈', '/');

history.back(); // 뒤로

history.forward();// 앞으로

window.addEventListener('popstate', event => {

  console.log('라우트 변경:', event.state);

});

/* ── Clipboard API ── */

async function copyToClipboard(text) {

  await navigator.clipboard.writeText(text);
showToast('클립보드에 복사됐습니다!');

}

async function pasteFromClipboard() {

  return navigator.clipboard.readText();

}


/* ============================================================
   7.5 종합 실전 --- localStorage + fetch API 북마크 앱 완성
   ============================================================ */

/* 7.5 종합 실전: localStorage + fetch API 통합 --- 북마크 관리 앱 */

/* ─── 설정 관리 (localStorage) ─── */

const AppConfig = {

  STORAGE_KEY: 'bookmark_app', API_BASE: 'https://jsonplaceholder.typicode.com', defaults: { theme: 'light', fontSize: 16, language: 'ko', autoSave: true, bookmarks: [], lastSync: null, >}, load() { try { const saved = localStorage.getItem(this.STORAGE_KEY); return saved ? { ...this.defaults, ...JSON.parse(saved) } : { ...this.defaults }; } catch { return { ...this.defaults }; } }, save(data) { try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data)); return true; } catch (e) { alert('저장 공간이 부족합니다.'); return false; } }, reset() { localStorage.removeItem(this.STORAGE_KEY); return { ...this.defaults }; }

};

/* ─── 북마크 앱 메인 ─── */

class BookmarkApp {

  constructor() { this.state = AppConfig.load();
this.api = new ApiClient(AppConfig.API_BASE);
this.init(); }
init() { this.applyTheme(this.state.theme);
this.applyFontSize(this.state.fontSize);
this.renderBookmarks();
this.bindEvents();
this.autoSaveTimer = null; } // ─── 상태 업데이트 ─── updateState(patch) { this.state = { ...this.state, ...patch }; if (this.state.autoSave) this.scheduleSave(); }
scheduleSave() { clearTimeout(this.autoSaveTimer);
this.autoSaveTimer = setTimeout(() => { AppConfig.save(this.state);
this.showToast('자동 저장됨', 'info'); }, 500); } // ─── 북마크 CRUD ─── async addBookmark(post) { if (this.state.bookmarks.some(b => b.id === post.id)) { this.showToast('이미 저장된 게시글입니다.', 'warning'); return; } const bookmark = { id: post.id, title: post.title, body: post.body, savedAt: new Date().toISOString(), tags: [], >};
this.updateState({ bookmarks: [bookmark, ...this.state.bookmarks], lastSync: new Date().toISOString() >});
this.renderBookmarks();
this.showToast('북마크에 추가됐습니다!', 'success'); }
removeBookmark(id) { this.updateState({ bookmarks: this.state.bookmarks.filter(b => b.id !== id) >});
this.renderBookmarks();
this.showToast('북마크가 삭제됐습니다.', 'info'); } // ─── API에서 게시글 로딩 ─── async loadPosts(page = 1, limit = 5) { const listEl = document.getElementById('post-list');
listEl.innerHTML = '<div class="loading">게시글 불러오는
  중...</div>';
try { const posts = await this.api.get('/posts', { params: { _page: page, _limit: limit } }); const isBookmarked = id => this.state.bookmarks.some(b => b.id
  === id);
listEl.innerHTML = posts.map(post => ` <div class="post-item ${isBookmarked(post.id) ? 'bookmarked' : ''}"> <h4>${post.title}</h4> <p>${post.body.slice(0, 80)}...</p> <button class="btn-bookmark" data-post-id="${post.id}" data-title="${post.title.replace(/"/g, '&quot;')}" data-body="${post.body.slice(0,100).replace(/"/g, '&quot;')}"> ${isBookmarked(post.id) ? '★ 저장됨' : '☆ 저장'}
</button> </div> `).join(''); } catch (err) { listEl.innerHTML = `<div class="error">로딩 실패: ${err.message}</div>`; } } // ─── 북마크 렌더링 ─── renderBookmarks() { const el = document.getElementById('bookmark-list'); const bookmarks = this.state.bookmarks; if (!bookmarks.length) { el.innerHTML = '<p class="empty">저장된 북마크가
  없습니다.</p>'; return; }
el.innerHTML = bookmarks.map(b => ` <div class="bookmark-item"> <h4>${b.title}</h4> <small>${new
  Date(b.savedAt).toLocaleDateString('ko-KR')}</small> <button class="btn-remove" data-id="${b.id}">삭제</button> </div> `).join(''); } // ─── 테마 ─── applyTheme(theme) { document.documentElement.dataset.theme = theme; document.documentElement.style.setProperty( '--bg-color', theme === 'dark' ? '#1a1a2e' : '#fff' >); }
applyFontSize(size) { document.documentElement.style.fontSize = size + 'px'; } // ─── 이벤트 바인딩 ─── bindEvents() { // 북마크 추가 (이벤트 위임) document.getElementById('post-list')?.addEventListener('click', async e => { const btn = e.target.closest('.btn-bookmark'); if (!btn) return;
await this.addBookmark({ id: parseInt(btn.dataset.postId), title: btn.dataset.title, body: btn.dataset.body, >}); }); // 북마크 삭제 do cument.getElementById('bookmark-list')?.addEventListener('click', e => { const btn = e.target.closest('.btn-remove'); if (btn) this.removeBookmark(parseInt(btn.dataset.id)); }); // 테마 토글 d ocument.getElementById('theme-toggle')?.addEventListener('click', () => { const newTheme = this.state.theme === 'dark' ? 'light' : 'dark';
this.updateState({ theme: newTheme });
this.applyTheme(newTheme); }); // 설정 초기화 document.getElementById('reset-btn')?.addEventListener('click', () => { if (!confirm('모든 설정과 북마크를 초기화할까요?')) return;
this.state = AppConfig.reset();
this.renderBookmarks();
this.applyTheme(this.state.theme); }); // JSON 내보내기 > document.getElementById('export-btn')?.addEventListener('click', () => { const data = JSON.stringify(this.state, null, 2); const blob = new Blob([data], { type: 'application/json' }); const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `bookmarks-${Date.now()}.json`, >});
a.click();
URL.revokeObjectURL(a.href); }); }
showToast(msg, type = 'info') { const el = Object.assign(document.createElement('div'), { className: `toast toast-${type}`, textContent: msg >}); document.body.appendChild(el);
setTimeout(() => el.remove(), 2800); }

}

/* ─── 초기화 ─── */

document.addEventListener('DOMContentLoaded', () => {

  const app = new BookmarkApp();
app.loadPosts(1, 5); // 첫 페이지 로딩 window.app = app; // 개발 시 콘솔 접근용

});