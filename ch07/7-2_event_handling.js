/* ============================================================
   Chapter 7 - Section 7.2
   ============================================================ */

/* ------------------------------------------------------------ */

**이벤트 리스너·Event 객체·버블링·위임·키보드·커스텀·IntersectionObserver** /* ── addEventListener 기본 ── */

// 기본 문법: el.addEventListener(type, handler, options)

const btn = document.getElementById('myBtn');

// 함수 참조로 등록 (제거 가능)

function handleClick(event) {

  console.log('클릭됨:', event.target);

}

btn.addEventListener('click', handleClick);

btn.removeEventListener('click', handleClick); // 동일 함수 참조로 제거

// 익명 함수 --- 제거 불가 (메모리 누수 주의)

btn.addEventListener('click', () => console.log('클릭'));

/* ── options 객체 ── */

btn.addEventListener('click', handleClick, {

  once: true, // 이벤트 1번 발생 후 자동 제거
capture: false, // 캡처 단계 여부 (기본: 버블링 단계) passive: true, // preventDefault() 호출 안 한다고 선언 → 스크롤
  성능 향상

});

/* ── Event 객체 주요 속성 ── */

document.addEventListener('click', function(event) {

  event.type; // 'click'
event.target; // 실제 클릭된 요소 event.currentTarget; // 이벤트 리스너가 부착된 요소 event.timeStamp; // 이벤트 발생 시각(ms) event.clientX; // 뷰포트 기준 X 좌표 event.clientY; // 뷰포트 기준 Y 좌표 event.pageX; // 문서 기준 X 좌표 (스크롤 포함) event.pageY; // 문서 기준 Y 좌표 event.button; // 마우스 버튼 (0:왼쪽 1:가운데 2:오른쪽) event.ctrlKey; // Ctrl 키 눌림 여부 event.shiftKey; // Shift 키 event.altKey; // Alt 키 event.metaKey; // Meta(Cmd/Win) 키 event.preventDefault(); // 기본 동작 차단 (폼 제출·링크 이동 등) event.stopPropagation(); // 이벤트 전파 중단 (버블링 차단) event.stopImmediatePropagation(); // 같은 요소의 다른 리스너도 차단

});

/* ── 이벤트 버블링과 캡처링 ── */

// 이벤트 전파 3단계:

// 1. 캡처(Capturing): document → 이벤트 target 방향으로 하강

// 2. 타겟(Target): 이벤트 target에서 발생

// 3. 버블링(Bubbling): target → document 방향으로 상승

// 캡처 단계에서 처리 (capture: true)

document.addEventListener('click', e => {

  console.log('캡처: document');

}, { capture: true });

document.querySelector('div').addEventListener('click', e => {

  console.log('버블: div'); // e.stopPropagation(); // 상위로 버블링 차단

});

/* ── 이벤트 위임(Event Delegation) --- 핵심 패턴 ── */

// 문제: 동적으로 추가되는 아이템마다 이벤트 등록 시 비효율

// 해결: 공통 부모에 이벤트 등록 후 target으로 분기

const todoList = document.getElementById('todo-list');

// 리스트 자체에 이벤트 1개만 등록

todoList.addEventListener('click', function(event) {

  const item = event.target.closest('.todo-item'); if (!item) return; if (event.target.matches('.todo-delete')) { item.remove(); } else if (event.target.matches('.todo-checkbox')) { item.classList.toggle('done'); } else if (event.target.matches('.todo-edit')) { item.querySelector('.todo-text').contentEditable = 'true';
item.querySelector('.todo-text').focus(); }

});

/* ── 키보드 이벤트 ── */

document.addEventListener('keydown', function(event) {

  console.log(event.key); // 'Enter' 'ArrowUp' 'a' 'A' 'F1' 등 console.log(event.code); // 'KeyA' 'ArrowUp' 'Enter' --- 물리적 키 위치 // 단축키 구현 if (event.ctrlKey && event.key === 's') { event.preventDefault(); // 브라우저 저장 대화상자 차단 saveDocument(); } if (event.ctrlKey && event.shiftKey && event.key === 'F') { openFullscreenSearch(); } if (event.key === 'Escape') { closeModal(); }

});

/* ── 입력 이벤트 실전 ── */

const searchInput = document.getElementById('search');

// input: 실시간 (모든 문자 입력마다)

// change: 포커스 이탈 후 (최종 값 변경 시)

searchInput.addEventListener('input', debounce(function(e) {

  const query = e.target.value.trim(); if (query.length >= 2) fetchSearchResults(query);

}, 300));

/* ── 포커스 이벤트 ── */

const formInput = document.querySelector('.form-input');

formInput.addEventListener('focus', function() {

  this.parentElement.classList.add('focused');

});

formInput.addEventListener('blur', function() {

  this.parentElement.classList.remove('focused');
validateField(this); // 포커스 이탈 시 유효성 검사

});

/* ── 커스텀 이벤트 ── */

// 커스텀 이벤트 정의

const cartUpdated = new CustomEvent('cart:updated', {

  detail: { itemCount: 3, total: 89000 }, // 커스텀 데이터
bubbles: true, cancelable: true

});

// 이벤트 발송

document.querySelector('.cart').dispatchEvent(cartUpdated);

// 이벤트 수신

document.addEventListener('cart:updated', function(e) {

  const { itemCount, total } = e.detail; document.querySelector('.cart-count').textContent = itemCount; document.querySelector('.cart-total').textContent = total.toLocaleString() + '원';

});

/* ── IntersectionObserver: 스크롤 없는 가시성 감지 ── */

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible');
observer.unobserve(entry.target); // 1번만 실행 >} });

}, {

  root: null, // null = 뷰포트
rootMargin: '0px', // 여유 공간 threshold: 0.1 // 10% 이상 보일 때 발동

});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── MutationObserver: DOM 변경 감지 ── */

const mutationObs = new MutationObserver((mutations) => {

  mutations.forEach(m => { if (m.type === 'childList') { console.log('자식 추가:', m.addedNodes); console.log('자식 제거:', m.removedNodes); } if (m.type === 'attributes') { console.log('속성 변경:', m.attributeName, m.target); } });

});

mutationObs.observe(document.getElementById('todo-list'), {

  childList: true, // 자식 노드 추가/제거 감지
attributes: true, // 속성 변경 감지 subtree: true // 모든 자손 감지

});

// 감지 중단

mutationObs.disconnect();


/* ------------------------------------------------------------ */

**7.2 종합 실전 --- 검색 자동완성(키보드 탐색) + 드래그 앤 드롭 칸반** /* 7.2 종합 실전: 검색 자동완성 + 드래그 앤 드롭 보드 */

/* ─── 1. 검색 자동완성 ─── */

const searchData = [

  'HTML5 시맨틱 태그', 'CSS3 Flexbox', 'CSS3 Grid Layout', 'JavaScript ES6', 'JavaScript 클로저', 'JavaScript 비동기 처리', 'DOM 조작', '이벤트 리스너', 'fetch API', 'localStorage', 'React 컴포넌트', 'Vue.js 디렉티브', 'Node.js 서버',

];

function initAutoComplete(inputEl, dataList, onSelect) {

  const dropdown = document.createElement('ul');
dropdown.className = 'autocomplete-dropdown';
dropdown.setAttribute('role', 'listbox');
dropdown.style.display = 'none';
inputEl.parentElement.style.position = 'relative';
inputEl.parentElement.appendChild(dropdown); let activeIndex = -1;
function showDropdown(filtered) { dropdown.innerHTML = ''; if (filtered.length === 0) { dropdown.style.display = 'none';
  return; } const fragment = document.createDocumentFragment();
filtered.slice(0, 8).forEach((item, i) => { const li = document.createElement('li');
li.setAttribute('role', 'option');
li.setAttribute('aria-selected', 'false'); // 검색어 강조 (mark 태그) const query = inputEl.value.trim(); const regex = new RegExp(`(${query})`, 'gi');
li.innerHTML = item.replace(regex, '<mark>$1</mark>');
li.addEventListener('mousedown', e => { e.preventDefault(); // blur 이벤트 차단 onSelect(item);
inputEl.value = item;
dropdown.style.display = 'none'; });
fragment.appendChild(li); });
dropdown.appendChild(fragment);
dropdown.style.display = 'block';
activeIndex = -1; } // 실시간 필터링 (디바운스 적용) inputEl.addEventListener('input', debounce(function() { const query = this.value.trim().toLowerCase(); if (query.length < 1) { dropdown.style.display = 'none'; return;} const filtered = dataList.filter(item => item.toLowerCase().includes(query) >);
showDropdown(filtered); }, 200)); // 키보드 탐색 inputEl.addEventListener('keydown', e => { const items = dropdown.querySelectorAll('li'); if (!items.length) return; if (e.key === 'ArrowDown') { e.preventDefault();
activeIndex = (activeIndex + 1) % items.length; } else if (e.key === 'ArrowUp') { e.preventDefault();
activeIndex = (activeIndex - 1 + items.length) % items.length; } else if (e.key === 'Enter' && activeIndex >= 0) { e.preventDefault();
items[activeIndex].dispatchEvent(new MouseEvent('mousedown')); } else if (e.key === 'Escape') { dropdown.style.display = 'none'; }
items.forEach((item, i) => { item.classList.toggle('active', i === activeIndex);
item.setAttribute('aria-selected', i === activeIndex); }); }); // 포커스 이탈 시 닫기 inputEl.addEventListener('blur', () => { setTimeout(() => { dropdown.style.display = 'none'; }, 150); });

}

// 초기화

const searchInput = document.getElementById('search-input');

initAutoComplete(searchInput, searchData, (selected) => {

  console.log('선택됨:', selected);

});

/* ─── 2. 드래그 앤 드롭 칸반 보드 ─── */

let draggedItem = null;

document.querySelectorAll('.kanban-card').forEach(card => {

  card.setAttribute('draggable', 'true');
card.addEventListener('dragstart', function(e) { draggedItem = this;
this.classList.add('dragging');
e.dataTransfer.effectAllowed = 'move';
e.dataTransfer.setData('text/plain', this.dataset.id); });
card.addEventListener('dragend', function() { this.classList.remove('dragging');
draggedItem = null; });

});

document.querySelectorAll('.kanban-column').forEach(col => {

  col.addEventListener('dragover', function(e) { e.preventDefault(); // drop 허용
e.dataTransfer.dropEffect = 'move'; // 드롭 위치 미리보기: 가장 가까운 카드 아래에 삽입 const afterEl = getDragAfterElement(this, e.clientY); const placeholder = document.querySelector('.drag-placeholder'); if (placeholder) placeholder.remove(); const ph = document.createElement('div');
ph.className = 'drag-placeholder';
afterEl ? this.insertBefore(ph, afterEl) : this.appendChild(ph);
this.classList.add('dragover'); });
col.addEventListener('dragleave', function() { this.classList.remove('dragover'); });
col.addEventListener('drop', function(e) { e.preventDefault();
this.classList.remove('dragover'); document.querySelector('.drag-placeholder')?.remove(); const afterEl = getDragAfterElement(this, e.clientY);
afterEl ? this.insertBefore(draggedItem, afterEl) : this.appendChild(draggedItem); // 상태 업데이트 const newStatus = this.dataset.status;
updateCardStatus(draggedItem.dataset.id, newStatus); });

});

function getDragAfterElement(container, y) {

  const cards = [...container.querySelectorAll('.kanban-card:not(.dragging)')]; return cards.reduce((closest, card) => { const box = card.getBoundingClientRect(); const offset = y - box.top - box.height / 2; if (offset < 0 && offset closest.offset) { return { offset, element: card }; } return closest; }, { offset: Number.NEGATIVE_INFINITY }).element;

}