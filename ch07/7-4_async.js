/* ============================================================
   Chapter 7 - Section 7.4
   ============================================================ */

/* ============================================================
   setTimeout·setInterval·requestAnimationFrame·콜백 지옥
   ============================================================ */

/* ── setTimeout / clearTimeout ── */

// 기본 사용

const timerId = setTimeout(() => {

  console.log('3초 후 실행');

}, 3000);

// 취소

clearTimeout(timerId);

// 재귀 setTimeout: setInterval보다 정확한 반복 (콜백 완료 후 다음 예약)

function tick() {

  console.log(new Date().toLocaleTimeString());
setTimeout(tick, 1000); // 콜백 완료 후 1초 후 재실행

}

tick();

/* ── setInterval / clearInterval ── */

let seconds = 0;

const clockId = setInterval(() => {

  seconds++; document.getElementById('clock').textContent = `${seconds}초
  경과`; if (seconds >= 60) { clearInterval(clockId); console.log('타이머 종료'); }

}, 1000);

/* ── requestAnimationFrame: 60fps 애니메이션 ── */

function animate() {

  const box = document.getElementById('box'); let pos = 0; let rafId;
function step(timestamp) { pos += 2;
box.style.transform = `translateX(${pos}px)`; if (pos < 300) { rafId = requestAnimationFrame(step); // 다음 프레임 예약 >} }
rafId = requestAnimationFrame(step); // 페이지 비가시 시 자동 일시정지 document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(rafId); else rafId = requestAnimationFrame(step); });

}

/* ── 콜백 지옥 (Callback Hell) --- 문제점 이해 ── */

// 중첩이 깊어질수록 읽기·유지보수 어려움 → Promise/async-await로 해결

getUser(1, function(user) {

  getOrders(user.id, function(orders) { getOrderDetails(orders[0].id, function(details) { getProductInfo(details.productId, function(product) { console.log(product); // 4단계 중첩 }, function(err) { console.error(err); }); }, function(err) { console.error(err); }); }, function(err) { console.error(err); });

}, function(err) { console.error(err); });


/* ============================================================
   Promise --- 생성·then/catch/finally·all·allSettled·race·any
   ============================================================ */

/* ── Promise 생성과 사용 ── */

// Promise 생성

function fetchUser(id) {

  return new Promise((resolve, reject) => { setTimeout(() => { if (id <= 0) { reject(new Error('유효하지 않은 사용자 ID')); return; }
resolve({ id, name: '홍길동', email: 'hong@example.com' }); }, 500); });

}

// then/catch/finally 체이닝

fetchUser(1)

  .then(user => { console.log('사용자:', user.name); return user.id; // 다음 then으로 전달 >}) .then(id => fetchOrders(id)) // 반환값이 Promise면 자동 언래핑 .then(orders => { console.log('주문 수:', orders.length); return orders; }) .catch(err => { console.error('오류 발생:', err.message); return []; // 오류 복구 (이후 then은 계속 실행) >}) .finally(() => { hideLoader(); // 성공/실패 무관 로더 숨기기 >});

/* ── Promise.all: 병렬 처리 (모두 성공해야 함) ── */

Promise.all([

  fetchUser(1), fetchOrders(1), fetchStats(),

])

.then(([user, orders, stats]) => {

  // 세 개 모두 완료된 후 실행
renderDashboard({ user, orders, stats });

})

.catch(err => {

  console.error('하나라도 실패:', err);

});

/* ── Promise.allSettled: 모두 완료 (일부 실패 허용) ── */

Promise.allSettled([

  fetchUser(1), fetchUser(-1), // 실패
fetchStats(),

])

.then(results => {

  results.forEach((result, i) => { if (result.status === 'fulfilled') { console.log(`${i}번 성공:`, result.value); } else { console.log(`${i}번 실패:`, result.reason.message); } });

});

/* ── Promise.race: 가장 빠른 결과 ── */

// 타임아웃 구현

function withTimeout(promise, ms) {

  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error(`${ms}ms 타임아웃 초과`)), ms) ); return Promise.race([promise, timeout]);

}

withTimeout(fetchUser(1), 2000)

  .then(user => console.log('2초 안에 응답:', user))
.catch(err => console.error(err.message));

/* ── Promise.any: 하나라도 성공 ── */

// 미러 서버 중 가장 빠른 서버 사용

Promise.any([

  fetch('https://mirror1.example.com/data'), fetch('https://mirror2.example.com/data'), fetch('https://mirror3.example.com/data'),

])

.then(res => res.json())

.then(data => console.log('가장 빠른 서버 응답:', data))

.catch(err => console.error('모든 서버 실패:', err));

/* ── 프로미스 체이닝 vs async/await 비교 ── */

// Promise 체이닝

function loadData_promise() {

  return fetch('/api/users/1')
.then(res => res.json()) .then(user => fetch(`/api/orders?userId=${user.id}`)) .then(res => res.json()) .then(orders => ({ user, orders })); // user 스코프 문제!

}

// async/await (더 읽기 쉬움)

async function loadData_async() {

  const userRes = await fetch('/api/users/1'); const user = await userRes.json(); const orderRes = await fetch(`/api/orders?userId=${user.id}`); const orders = await orderRes.json(); return { user, orders }; // 스코프 문제 없음

}


/* ============================================================
   async/await --- 에러처리·순차vs병렬·for-of·재시도·Top-Level await
   ============================================================ */

/* ── async/await 기본 ── */

// async 함수: 항상 Promise 반환

async function getData() {

  return 42; // Promise.resolve(42)와 동일

}

getData().then(v => console.log(v)); // 42

// await: Promise가 이행될 때까지 함수 실행 일시 중단

async function fetchUserData(userId) {

  const response = await fetch(`/api/users/${userId}`); const user = await response.json(); return user;

}

/* ── 에러 처리: try/catch ── */

async function fetchWithErrorHandling(url) {

  try { const response = await fetch(url); if (!response.ok) { throw new Error(`HTTP Error ${response.status}: ${response.statusText}`); } const data = await response.json(); return { success: true, data }; } catch (error) { if (error.name === 'TypeError') { console.error('네트워크 연결 오류:', error.message); } else { console.error('요청 실패:', error.message); } return { success: false, error: error.message }; } finally { hideLoading(); // 항상 실행 >}

}

/* ── 순차 실행 vs 병렬 실행 ── */

// 순차: 총 시간 = 각 요청 시간의 합 (1s + 1s + 1s = 3s)

async function sequential() {

  const user = await fetchUser(1); // 1s 대기 const orders = await fetchOrders(1); // 1s 대기 const stats = await fetchStats(); // 1s 대기 return { user, orders, stats };

}

// 병렬: 총 시간 = 가장 긴 요청 시간 (max(1s, 1s, 1s) = 1s)

async function parallel() {

  const [user, orders, stats] = await Promise.all([ fetchUser(1), fetchOrders(1), fetchStats() ]); return { user, orders, stats };

}

// 혼합: 의존 관계에 따라 분리

async function mixed() {

  const user = await fetchUser(1); // 먼저 필요 // 그 다음부터는 병렬 실행 const [orders, profile] = await Promise.all([ fetchOrders(user.id), fetchProfile(user.id) >]); return { user, orders, profile };

}

/* ── for...of + await: 순차 비동기 반복 ── */

async function processSequentially(ids) {

  const results = []; for (const id of ids) { const data = await fetchUser(id); // 순서 보장 results.push(data);
await delay(100); // 과부하 방지 (rate limiting) >} return results;

}

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

/* ── 배열 비동기 병렬 처리 ── */

async function processParallel(ids) {

  return Promise.all(ids.map(id => fetchUser(id))); // 병렬 실행

}

/* ── 재시도 로직 (Retry) ── */

async function fetchWithRetry(url, maxRetries = 3, delayMs = 1000) {

  for (let attempt = 1; attempt <= maxRetries; attempt++) { try { const res = await fetch(url); if (!res.ok) throw new Error(`HTTP ${res.status}`); return await res.json(); } catch (err) { console.warn(`시도 ${attempt}/${maxRetries} 실패: ${err.message}`); if (attempt === maxRetries) throw err;
await delay(delayMs * attempt); // 지수 백오프 >} }

}

/* ── Top-Level await (ES2022, 모듈에서만) ── */

// type="module" 스크립트에서 async 함수 없이 await 사용 가능

// const config = await fetch('/api/config').then(r => r.json());


/* ============================================================
   7.4 종합 실전 --- JSONPlaceholder API (병렬로딩·댓글·POST·통계)
   ============================================================ */

/* 7.4 종합 실전: JSONPlaceholder API 비동기 처리 완성 */

const BASE_URL = 'https://jsonplaceholder.typicode.com';

/* ─── 공통 fetch 유틸리티 ─── */

async function apiFetch(endpoint, options = {}) {

  const defaultOptions = { headers: { 'Content-Type': 'application/json' } }; const res = await fetch(`${BASE_URL}${endpoint}`, { ...defaultOptions, ...options }); if (!res.ok) throw new Error(`${res.status} ${res.statusText}: ${endpoint}`); return res.json();

}

/* ─── 1. 게시글 목록 + 사용자 정보 병렬 로딩 ─── */

async function loadBlogData() {

  const loadingEl = document.getElementById('loading'); const errorEl = document.getElementById('error'); const postsEl = document.getElementById('posts');
loadingEl.style.display = 'block';
errorEl.style.display = 'none';
try { // 게시글 + 사용자 병렬 로딩 const [posts, users] = await Promise.all([ apiFetch('/posts'), apiFetch('/users') >]); // 사용자 Map 생성 (ID → 사용자) const userMap = new Map(users.map(u => [u.id, u])); // 처음 10개만 + 사용자 정보 결합 const enrichedPosts = posts.slice(0, 10).map(post => ({ ...post, author: userMap.get(post.userId)?.name ?? '익명', email: userMap.get(post.userId)?.email ?? '', >})); // DOM 렌더링 postsEl.innerHTML = enrichedPosts.map(post => ` <article class="post-card" data-id="${post.id}"> <h3>${post.title}</h3> <p>${post.body}</p> <footer> <span>✍ ${post.author}</span> <button class="btn-detail" data-id="${post.id}">댓글
  보기</button> </footer> </article> `).join(''); // 이벤트 위임으로 댓글 버튼 처리 postsEl.addEventListener('click', async e => { const btn = e.target.closest('.btn-detail'); if (!btn) return;
await loadPostComments(btn.dataset.id); }); } catch (err) { errorEl.textContent = `오류: ${err.message}`;
errorEl.style.display = 'block'; } finally { loadingEl.style.display = 'none'; }

}

/* ─── 2. 특정 게시글 + 댓글 순차 로딩 ─── */

async function loadPostComments(postId) {

  const modal = document.getElementById('comment-modal');
modal.style.display = 'flex';
modal.innerHTML = '<div class="modal-loading">로딩
  중...</div>';
try { const [post, comments] = await Promise.all([ apiFetch(`/posts/${postId}`), apiFetch(`/posts/${postId}/comments`), >]);
modal.innerHTML = ` <div class="modal-content"> <button class="modal-close" id="close-modal">✕</button> <h2>${post.title}</h2> <p>${post.body}</p> <h3>댓글 ${comments.length}개</h3> <ul class="comment-list"> ${comments.map(c => ` <li> <strong>${c.name}</strong> <small>${c.email}</small> <p>${c.body}</p> </li> `).join('')}
</ul> </div> `; document.getElementById('close-modal').addEventListener('click', () => { modal.style.display = 'none'; }); } catch (err) { modal.innerHTML = `<p class="error">댓글 로딩 실패: ${err.message}</p>`; }

}

/* ─── 3. 게시글 생성 (POST) ─── */

async function createPost(formData) {

  const submitBtn = document.getElementById('submit-btn');
submitBtn.disabled = true;
submitBtn.textContent = '등록 중...';
try { const newPost = await apiFetch('/posts', { method: 'POST', body: JSON.stringify({ title: formData.get('title'), body: formData.get('content'), userId: 1 >}) >}); console.log('생성된 게시글 ID:', newPost.id); // 항상 101 반환
  (더미 API)
showNotification('게시글이 등록되었습니다!', 'success'); document.getElementById('post-form').reset(); } catch (err) { showNotification(`등록 실패: ${err.message}`, 'error'); } finally { submitBtn.disabled = false;
submitBtn.textContent = '등록하기'; }

}

/* ─── 4. 할일 통계 + 필터 ─── */

async function loadTodoStats() {

  const todos = await apiFetch('/todos'); const stats = todos.reduce((acc, todo) => { acc.total++; if (todo.completed) acc.done++;
acc.byUser[todo.userId] = acc.byUser[todo.userId] || { total:0, done:0 };
acc.byUser[todo.userId].total++; if (todo.completed) acc.byUser[todo.userId].done++; return acc; }, { total:0, done:0, byUser:{} }); console.log(`전체 ${stats.total}개 / 완료 ${stats.done}개 / 미완료 ${stats.total - stats.done}개`); console.table(stats.byUser); return stats;

}

/* ─── 알림 함수 ─── */

function showNotification(message, type = 'info') {

  const el = document.createElement('div');
el.className = `notification notification-${type}`;
el.textContent = message; document.body.appendChild(el);
setTimeout(() => el.remove(), 3000);

}

/* ─── 초기 실행 ─── */

document.addEventListener('DOMContentLoaded', loadBlogData);

document.getElementById('post-form')?.addEventListener('submit', async e => {

  e.preventDefault();
await createPost(new FormData(e.target));

});