/* ============================================================
   Chapter 7 - Section 7.1
   ============================================================ */

/* ============================================================
   DOM 요소 선택·탐색·성능 팁 종합
   ============================================================ */

/* ── 요소 선택 예제 ── */

// 단일 요소 선택

const header = document.getElementById('main-header');

const firstBtn= document.querySelector('.btn');

const navLink = document.querySelector('nav ul li:first-child a');

// 여러 요소 선택

const allBtns = document.querySelectorAll('.btn'); // NodeList (정적)

const allLinks = document.getElementsByTagName('a'); // HTMLCollection (동적)

const activeItems= document.querySelectorAll('.item.active');

// NodeList를 배열로 변환 (forEach·map·filter 사용 가능)

const btnsArray = Array.from(allBtns);

const btnsArray2= [...allBtns];

// 모든 버튼에 이벤트 추가

allBtns.forEach(btn => {

  btn.addEventListener('click', () => console.log(btn.textContent));

});

// 복잡한 CSS 선택자 활용

const checkedInputs = document.querySelectorAll('input[type=checkbox]:checked');

const emptyParagraphs = document.querySelectorAll('p:empty');

const lastTableRow = document.querySelector('table tbody tr:last-child');

const hoverCards = document.querySelectorAll('.card:not(.disabled)');

// DOM 탐색

const card = document.querySelector('.card');

const parent = card.parentElement;

const children = card.children; // HTMLCollection

const siblings = card.nextElementSibling;

// closest(): 이벤트 위임에서 특정 조상 찾기

document.addEventListener('click', e => {

  const card = e.target.closest('.card'); // 클릭한 요소의 가장 가까운 .card 조상 if (card) { console.log('카드 클릭:', card.dataset.id); }

});

// matches(): 요소가 특정 선택자와 일치하는지 확인

const el = document.querySelector('.btn');

if (el.matches('.btn-primary, .btn-secondary')) {

  console.log('주요 버튼입니다.');

}

/* ── 성능 팁 ── */

// 1. 자주 사용하는 요소는 변수에 캐싱

const modal = document.getElementById('modal'); // 한 번 선택 후 재사용

// 2. 루프 밖에서 선택

const items = document.querySelectorAll('.item'); // 루프 안에서 매번 선택 금지

items.forEach(item => { /* 처리 */ });

// 3. getElementById가 querySelector보다 빠름

// document.querySelector('#id') 보다

// document.getElementById('id') 가 성능상 유리


/* ------------------------------------------------------------ */

**te xtContent·innerHTML·insertAdjacentHTML·createElement·속성·classList** /* ── 내용 변경 종합 예제 ── */

/* 1. textContent vs innerHTML */

const para = document.querySelector('p');

// textContent: 텍스트만 (HTML 태그를 텍스트로 처리 --- XSS 안전)

para.textContent = '<strong>굵은 글씨</strong>';

// → 화면에 '<strong>굵은 글씨</strong>' 문자가 그대로 표시됨

// innerHTML: HTML 파싱 후 렌더링 (XSS 위험 --- 신뢰할 수 없는 데이터 금지)

para.innerHTML = '<strong>굵은 글씨</strong>';

// → 화면에 굵은 글씨로 표시됨

// XSS 공격 예시 (절대 하지 말 것)

// para.innerHTML = userInput; // userInput이 '<script>악성코드</script>' 이면 위험!

/* 2. insertAdjacentHTML: 빠르고 위치 지정 가능 */

const list = document.querySelector('ul');

// 4가지 위치:

list.insertAdjacentHTML('beforebegin', '<p>목록 앞에 단락</p>'); // ul 바로 앞

list.insertAdjacentHTML('afterbegin', '<li>첫 번째 항목</li>'); // ul 안, 첫 자식 앞

list.insertAdjacentHTML('beforeend', '<li>마지막 항목</li>');
// ul 안, 마지막 자식 뒤

list.insertAdjacentHTML('afterend', '<p>목록 뒤에 단락</p>');
// ul 바로 뒤

/* 3. 요소 생성 및 추가 */

function createCard(title, content, imageUrl) {

  const card = document.createElement('div');
card.className = 'card';
card.dataset.title = title; // data-title 속성 const img = document.createElement('img');
img.src = imageUrl;
img.alt = title;
img.loading = 'lazy'; const body = document.createElement('div');
body.className = 'card__body'; const h3 = document.createElement('h3');
h3.textContent = title; // textContent: XSS 안전 const p = document.createElement('p');
p.textContent = content;
body.append(h3, p); // 여러 요소 동시 추가 card.append(img, body); return card;

}

/* 4. DocumentFragment: 성능 최적화 */

const items = ['사과', '바나나', '딸기', '포도', '망고'];

const fragment = document.createDocumentFragment();

items.forEach(item => {

  const li = document.createElement('li');
li.textContent = item;
fragment.appendChild(li);

});

// DOM 접근 1번으로 모든 항목 추가 (리플로우 1회)

document.querySelector('ul').appendChild(fragment);

/* 5. 속성 조작 */

const link = document.querySelector('a');

link.getAttribute('href'); // 'https://...'

link.setAttribute('target', '_blank'); // target 속성 추가

link.setAttribute('rel', 'noopener noreferrer');

link.removeAttribute('title'); // title 제거

link.hasAttribute('href'); // true

// 특수 속성 (Boolean 속성)

const input = document.querySelector('input');

input.disabled = true; // 비활성화

input.readOnly = false; // 읽기 전용 해제

input.required = true; // 필수 지정

input.checked = false; // 체크 해제

// dataset: data-* 속성

const card2 = document.querySelector('[data-id]');

card2.dataset.id; // data-id 값 읽기

card2.dataset.userId = '123'; // data-user-id 속성 설정

card2.dataset.isActive = 'true'; // data-is-active 설정

/* 6. classList 조작 */

const el = document.querySelector('.btn');

el.classList.add('btn-primary', 'btn-lg'); // 여러 클래스 동시 추가

el.classList.remove('btn-secondary');

el.classList.toggle('active'); // 있으면 제거, 없으면 추가

el.classList.toggle('open', isOpen); // 두 번째 인자로 강제 on/off

el.classList.contains('btn-primary'); // true

el.classList.replace('btn-sm', 'btn-lg'); // sm → lg 교체

el.className; // 'btn btn-primary btn-lg'

el.className = 'btn'; // 클래스 전체 교체


/* ------------------------------------------------------------ */

**스타일 제어 --- inline style·classList·getComputedStyle·크기·위치·스크롤** /* ── 스타일 제어 방법 3가지 ── */

const box = document.querySelector('.box');

/* 방법 1: style 프로퍼티 (인라인 스타일 직접 설정) */

// CSS 속성명: 카멜케이스 사용 (background-color → backgroundColor)

box.style.backgroundColor = '#2c3e50';

box.style.width = '200px';

box.style.height = '100px';

box.style.borderRadius = '8px';

box.style.transform = 'translateX(50px)';

box.style.transition = 'all 0.3s ease';

// CSS 변수(Custom Property) 설정

box.style.setProperty('--primary-color', '#3498db');

box.style.getPropertyValue('--primary-color'); // '#3498db'

box.style.removeProperty('--primary-color');

// 여러 스타일 일괄 설정 (cssText)

box.style.cssText = 'width:200px; height:100px; background:#e74c3c;
border-radius:8px;';

// 주의: cssText 할당은 기존 인라인 스타일을 전부 덮어씀

/* 방법 2: classList 토글 (권장) */

// CSS에 미리 클래스 정의 후 JS로 토글

// .is-active { transform: translateX(200px); opacity: 1; }

box.classList.toggle('is-active');

box.classList.add('hidden');

box.classList.remove('hidden');

/* 방법 3: getComputedStyle --- 실제 적용된 스타일 읽기 */

// style 프로퍼티는 인라인 스타일만 반환 → CSS 파일 스타일은 읽지 못함

const computed = window.getComputedStyle(box);

computed.backgroundColor; // 'rgb(44, 62, 80)' --- 실제 계산된 배경색

computed.width; // '200px' --- 실제 너비

computed.display; // 'block'

computed.getPropertyValue('--primary-color'); // CSS 변수값도 읽기 가능

/* CSS 변수(Custom Property) 전역 조작 */

// :root 변수 변경 (다크 모드 전환 등)

document.documentElement.style.setProperty('--bg-color', '#1a1a2e');

document.documentElement.style.setProperty('--text-color', '#e0e0e0');

/* 다크 모드 토글 예제 */

function toggleDarkMode() {

  const isDark = document.documentElement.classList.toggle('dark');
localStorage.setItem('darkMode', isDark);

}

/* 요소 크기·위치 정보 */

// getBoundingClientRect(): 뷰포트 기준 위치와 크기

const rect = box.getBoundingClientRect();

rect.top; // 뷰포트 상단에서의 거리

rect.left; // 뷰포트 좌측에서의 거리

rect.width; // 요소 너비

rect.height; // 요소 높이

rect.right; // rect.left + rect.width

rect.bottom; // rect.top + rect.height

// offsetWidth/offsetHeight: border 포함 크기

box.offsetWidth; // padding + border 포함

box.offsetHeight;

box.offsetTop; // offsetParent로부터의 상단 거리

box.offsetLeft;

// scrollWidth/scrollHeight: 스크롤 포함 전체 크기

box.scrollWidth;

box.scrollHeight;

box.scrollTop; // 현재 스크롤 위치

/* 스크롤 제어 */

window.scrollTo({ top: 0, behavior: 'smooth' }); // 최상단으로 부드럽게

window.scrollBy({ top: 100, behavior: 'smooth' }); // 100px 아래로

box.scrollIntoView({ behavior: 'smooth', block: 'center' }); // 요소 중앙으로

/* 요소 표시/숨기기 패턴 */

// 1. display none/block (공간 없앰)

el.style.display = 'none';

el.style.display = ''; // 인라인 스타일 제거 → CSS 기본값 복원

// 2. visibility (공간 유지, 스크린 리더 무시)

el.style.visibility = 'hidden';

el.style.visibility = 'visible';

// 3. opacity (공간 유지, 클릭 가능)

el.style.opacity = '0';

el.style.opacity = '1';

// 4. classList 토글 (권장)

el.classList.toggle('is-hidden');

// CSS: .is-hidden { display: none; }


/* ============================================================
   7.1 종합 실전 --- 동적 할일 목록 (CRUD·localStorage·DOM조작 통합)
   ============================================================ */

/* 7.1 종합 실전: 동적 할일 목록 (DOM 조작 핵심 총정리) */

/* HTML 구조:

<div class="todo-app">

  <h1>할일 목록</h1> <form id="todo-form"> <input type="text" id="todo-input" placeholder="할일 입력..." required> <button type="submit">추가</button> </form> <div id="todo-filter"> <button class="filter-btn active" data-filter="all">전체</button> <button class="filter-btn" data-filter="active">진행중</button> <button class="filter-btn" data-filter="done">완료</button> </div> <ul id="todo-list"></ul> <div id="todo-stats"></div>

</div>

*/

/* JavaScript */

// ── 상태 ──

let todos = JSON.parse(localStorage.getItem('todos')) || [];

let nextId = Math.max(0, ...todos.map(t => t.id)) + 1;

let currentFilter = 'all';

// ── DOM 참조 ──

const form = document.getElementById('todo-form');

const input = document.getElementById('todo-input');

const list = document.getElementById('todo-list');

const stats = document.getElementById('todo-stats');

const filters= document.querySelectorAll('.filter-btn');

// ── 저장 ──

function saveTodos() {

  localStorage.setItem('todos', JSON.stringify(todos));

}

// ── 할일 추가 ──

function addTodo(text) {

  const todo = { id: nextId++, text: text.trim(), done: false, createdAt: new Date().toISOString() };
todos.unshift(todo); // 최신 항목을 앞에 saveTodos();
renderTodos();

}

// ── 할일 토글 (완료/미완료) ──

function toggleTodo(id) {

  const todo = todos.find(t => t.id === id); if (todo) { todo.done = !todo.done;
saveTodos();
renderTodos(); }

}

// ── 할일 삭제 ──

function deleteTodo(id) {

  todos = todos.filter(t => t.id !== id);
saveTodos();
renderTodos();

}

// ── 할일 수정 ──

function editTodo(id, newText) {

  const todo = todos.find(t => t.id === id); if (todo && newText.trim()) { todo.text = newText.trim();
saveTodos();
renderTodos(); }

}

// ── 할일 아이템 DOM 생성 ──

function createTodoItem(todo) {

  const li = document.createElement('li');
li.className = `todo-item ${todo.done ? 'done' : ''}`;
li.dataset.id = todo.id; // 체크박스 const checkbox = document.createElement('input');
checkbox.type = 'checkbox';
checkbox.checked = todo.done;
checkbox.setAttribute('aria-label', `${todo.text} 완료 토글`); // 텍스트 (클릭 시 수정 모드) const span = document.createElement('span');
span.className = 'todo-text';
span.textContent = todo.text; // 수정 입력 const editInput = document.createElement('input');
editInput.type = 'text';
editInput.className = 'todo-edit-input';
editInput.style.display = 'none';
editInput.value = todo.text; // 삭제 버튼 const deleteBtn = document.createElement('button');
deleteBtn.className = 'todo-delete';
deleteBtn.textContent = '🗑';
deleteBtn.setAttribute('aria-label', `${todo.text} 삭제`);
li.append(checkbox, span, editInput, deleteBtn); // 이벤트 핸들러 (클로저로 id 기억) checkbox.addEventListener('change', () => toggleTodo(todo.id));
span.addEventListener('dblclick', () => { span.style.display = 'none';
editInput.style.display = 'inline-block';
editInput.focus();
editInput.select(); });
editInput.addEventListener('keydown', e => { if (e.key === 'Enter') { editTodo(todo.id, editInput.value); } if (e.key === 'Escape') { renderTodos(); } });
editInput.addEventListener('blur', () => editTodo(todo.id, editInput.value));
deleteBtn.addEventListener('click', () => { if (confirm(`'${todo.text}'를 삭제하시겠습니까?`))
  deleteTodo(todo.id); }); return li;

}

// ── 렌더링 ──

function renderTodos() {

  const filtered = todos.filter(t => { if (currentFilter === 'active') return !t.done; if (currentFilter === 'done') return t.done; return true; // 'all' >}); // DocumentFragment로 일괄 삽입 (리플로우 최소화) const fragment = document.createDocumentFragment();
filtered.forEach(todo => fragment.appendChild(createTodoItem(todo)));
list.innerHTML = ''; // 초기화 if (filtered.length === 0) { const empty = document.createElement('li');
empty.className = 'todo-empty';
empty.textContent = '할일이 없습니다. 새 할일을 추가하세요!';
fragment.appendChild(empty); }
list.appendChild(fragment); // 통계 업데이트 const total = todos.length; const done = todos.filter(t => t.done).length;
stats.textContent = `전체 ${total}개 / 완료 ${done}개 / 미완료
  ${total - done}개`;

}

// ── 폼 제출 ──

form.addEventListener('submit', e => {

  e.preventDefault(); if (input.value.trim()) { addTodo(input.value);
input.value = '';
input.focus(); }

});

// ── 필터 버튼 ──

filters.forEach(btn => {

  btn.addEventListener('click', () => { currentFilter = btn.dataset.filter;
filters.forEach(b => b.classList.remove('active'));
btn.classList.add('active');
renderTodos(); });

});

// ── 초기 렌더링 ──

renderTodos();