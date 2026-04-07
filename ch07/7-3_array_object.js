/* ============================================================
   Chapter 7 - Section 7.3
   ============================================================ */

/* ============================================================
   map·filter·forEach·reduce 실전 데이터 변환·렌더링·파이프라인
   ============================================================ */

/* ── 실전 데이터 변환 패턴 ── */

const products = [

  { id:1, name:'HTML5 교재', price:28000, category:'book', rating:4.8, stock:15 }, { id:2, name:'CSS3 교재', price:25000, category:'book', rating:4.5, stock:8 }, { id:3, name:'무선 마우스', price:35000, category:'device', rating:4.2, stock:3 }, { id:4, name:'키보드', price:89000, category:'device', rating:4.9, stock:0 }, { id:5, name:'모니터 암', price:65000, category:'device', rating:4.6, stock:12 }, { id:6, name:'JS 교재', price:32000, category:'book', rating:4.7, stock:20 },

];

/* 1. 리스트 렌더링 --- map으로 HTML 생성 */

function renderProductList(items) {

  const container = document.getElementById('product-list');
container.innerHTML = items.map(p => ` <article class="product-card" data-id="${p.id}"> <h3>${p.name}</h3> <p class="price">${p.price.toLocaleString()}원</p> <p class="rating">★ ${p.rating}</p> <button class="btn-add" ${p.stock === 0 ? 'disabled' : ''}> ${p.stock === 0 ? '품절' : '장바구니 담기'}
</button> </article> `).join('');

}

/* 2. 필터링 + 정렬 조합 */

function getFilteredProducts({ category, minRating, maxPrice, sortBy, inStockOnly } = {}) {

  return products
.filter(p => !category || p.category === category) .filter(p => !minRating || p.rating >= minRating) .filter(p => !maxPrice || p.price <= maxPrice) .filter(p => !inStockOnly || p.stock 0) .sort((a, b) => { switch (sortBy) { case 'price_asc': return a.price - b.price;
case 'price_desc': return b.price - a.price;
case 'rating_desc': return b.rating - a.rating;
case 'stock_desc': return b.stock - a.stock;
default: return a.id - b.id; } });

}

// 책 카테고리 + 4.5점 이상 + 3만원 이하 + 재고 있음

const filtered = getFilteredProducts({

  category: 'book', minRating: 4.5, maxPrice: 30000, inStockOnly: true, sortBy: 'rating_desc'

});

renderProductList(filtered);

/* 3. 집계: reduce 활용 */

const stats = products.reduce((acc, p) => {

  // 카테고리별 집계
acc.byCategory[p.category] = acc.byCategory[p.category] || { count:0, totalRevenue:0 };
acc.byCategory[p.category].count++;
acc.byCategory[p.category].totalRevenue += p.price * p.stock; // 전체 통계 acc.totalProducts++;
acc.totalStock += p.stock;
acc.totalValue += p.price * p.stock;
acc.avgPrice = acc.totalValue / acc.totalProducts; // 임시 // 최고·최저 평점 if (p.rating acc.maxRating.rating) acc.maxRating = p; if (p.rating < acc.minRating.rating) acc.minRating = p; return acc;

}, {

  byCategory: {}, totalProducts: 0, totalStock: 0, totalValue: 0, avgPrice: 0, maxRating: { rating: -Infinity }, minRating: { rating: Infinity },

});

console.table(stats.byCategory);

/* 4. 변환 파이프라인 */

// 데이터를 단계별로 변환하는 파이프 함수

const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);

const processProducts = pipe(

  arr => arr.filter(p => p.stock 0), // 재고 있는 것만
arr => arr.map(p => ({ ...p, discountPrice: p.price * 0.9 })), // 10% 할인가 추가 arr => arr.sort((a, b) => b.rating - a.rating), // 평점 내림차순 arr => arr.slice(0, 3) // 상위 3개만

);

const topDiscounted = processProducts(products);

console.log(topDiscounted.map(p => `${p.name}: ${p.discountPrice.toLocaleString()}원`));

/* 5. forEach: DOM 업데이트 부수효과 */

// 검색어 하이라이트

function highlightSearch(keyword) {

  const regex = new RegExp(keyword, 'gi'); document.querySelectorAll('.product-card h3').forEach(el => { el.innerHTML = el.textContent.replace(regex, match => `<mark>${match}</mark>` >); });

}

/* 6. 중첩 배열 처리 */

const orders = [

  { id: 1, items: [{ productId:1, qty:2 }, { productId:3, qty:1 }]}, { id: 2, items: [{ productId:2, qty:3 }, { productId:6, qty:2 }]},

];

// 모든 주문 항목 평탄화 + 총 수량 계산

const allItems = orders.flatMap(order =>

  order.items.map(item => ({ ...item, orderId: order.id }))

);

// [{ productId:1, qty:2, orderId:1 }, { productId:3, qty:1, orderId:1 }, ...]

const qtyByProduct = allItems.reduce((acc, item) => {

  acc[item.productId] = (acc[item.productId] || 0) + item.qty; return acc;

}, {});

// { '1': 2, '3': 1, '2': 3, '6': 2 }


/* ------------------------------------------------------------ */

**JSON.s tringify·parse·replacer·reviver·깊은복사·structuredClone·유효성검사** /* ── JSON 기본 ── */

// JSON.stringify: JS 값 → JSON 문자열

const user = {

  id: 1, name: '홍길동', age: 28, hobbies: ['코딩', '독서'], address: { city: '서울', zip: '06230' }, createdAt: new Date(), // Date → ISO 문자열로 변환
password: undefined, // undefined → 직렬화 제외 fn: () => {}, // function → 직렬화 제외

};

const json = JSON.stringify(user);

// '{"id":1,"n ame":"홍길동","age":28,"hobbies":["코딩","독서"],...}'

// 두 번째 인자: replacer (직렬화할 키 선택 또는 변환 함수)

const partial = JSON.stringify(user, ['id', 'name', 'age']);

// '{"id":1,"name":"홍길동","age":28}'

const transformed = JSON.stringify(user, (key, value) => {

  if (key === 'password') return undefined; // 제외 if (typeof value === 'number') return value * 2; // 변환 return value;

});

// 세 번째 인자: indent (들여쓰기)

const pretty = JSON.stringify(user, null, 2); // 2칸 들여쓰기

console.log(pretty);

// JSON.parse: JSON 문자열 → JS 값

const parsed = JSON.parse(json);

console.log(parsed.name); // '홍길동'

// 두 번째 인자: reviver (파싱 후 변환 함수)

const withDate = JSON.parse(json, (key, value) => {

  if (key === 'createdAt') return new Date(value); // Date 복원 return value;

});

/* ── 오류 처리 ── */

function safeJsonParse(jsonStr, fallback = null) {

  try { return JSON.parse(jsonStr); } catch (e) { console.error('JSON 파싱 오류:', e.message); return fallback; }

}

const data = safeJsonParse(localStorage.getItem('config'), {});

/* ── 깊은 복사(Deep Clone) ── */

const original = { a: 1, b: { c: 2, d: [3, 4] }, e: new Date() };

// 얕은 복사: 중첩 객체 공유됨

const shallow = { ...original };

shallow.b.c = 99; // original.b.c도 99로 변경! (같은 참조)

// JSON 깊은 복사: 간단하지만 제한 있음 (undefined/Date/함수 손실)

const deepJson = JSON.parse(JSON.stringify(original));

deepJson.b.c = 99; // original.b.c = 2 (독립적)

// structuredClone: 최신 깊은 복사 API (Chrome 98+, Node 17+)

const deepStructured = structuredClone(original);

// Date, Map, Set, ArrayBuffer 등도 올바르게 복사

/* ── JSON 유효성 검사 패턴 ── */

function isValidUser(data) {

  if (typeof data !== 'object' || data === null) return false; if (typeof data.id !== 'number') return false; if (typeof data.name !== 'string' || data.name.trim() === '')
  return false; if (!Array.isArray(data.hobbies)) return false; return true;

}

/* ── 실전: API 응답 처리 패턴 ── */

async function fetchAndProcess(url) {

  const res = await fetch(url); if (!res.ok) throw new Error(`HTTP Error: ${res.status}`); const json = await res.json(); // 자동으로 JSON.parse 수행 // 응답 형식 검증 if (!json.data || !Array.isArray(json.data)) { throw new Error('예상치 못한 응답 형식'); } return json.data.map(item => ({ id: item.id, name: item.name ?? '이름 없음', email: item.email?.toLowerCase() ?? '', // Date 문자열 → Date 객체로 변환 createdAt: item.createdAt ? new Date(item.createdAt) : null, >}));

}

/* ── JSON으로 상태 직렬화/역직렬화 ── */

// 앱 상태 저장

function saveState(state) {

  try { localStorage.setItem('appState', JSON.stringify(state)); } catch (e) { console.error('저장 오류:', e); // QuotaExceededError 등 >}

}

// 앱 상태 복원

function loadState(defaultState = {}) {

  return safeJsonParse(localStorage.getItem('appState'), defaultState);

}


/* ------------------------------------------------------------ */

**7.3 종합 실전 --- JSON 데이터 대시보드 (통계카드·테이블·차트·내보내기)** /* 7.3 종합 실전: JSON 데이터 → DOM 렌더링 대시보드 */

/* 샘플 JSON 데이터 (실제로는 fetch API로 가져옴) */

const dashboardData = {

  stats: { totalUsers: 1582, activeToday: 347, revenue: 12840000, growthRate: 12.5 }, recentOrders: [ { id:'ORD-001', user:'홍길동', product:'HTML5 교재', amount:56000, status:'shipped', date:'2024-03-15' }, { id:'ORD-002', user:'김철수', product:'무선 마우스', amount:35000, status:'pending', date:'2024-03-15' }, { id:'ORD-003', user:'이영희', product:'기계식
  키보드',amount:89000,status:'delivered',date:'2024-03-14' }, { id:'ORD-004', user:'박민준', product:'CSS3 교재', amount:25000, status:'cancelled',date:'2024-03-14' }, { id:'ORD-005', user:'정수연', product:'JS 교재', amount:32000, status:'shipped', date:'2024-03-13' }, >], chartData: [ { month:'1월', revenue:850000, orders:42 }, { month:'2월', revenue:920000, orders:51 }, { month:'3월', revenue:1284000, orders:68 }, >]

};

/* ─── 통계 카드 렌더링 ─── */

function renderStats(stats) {

  const container = document.getElementById('stats-container'); const statItems = [ { label: '전체 회원', value: stats.totalUsers.toLocaleString() + '명', icon: '👥', trend: '+5.2%' }, { label: '오늘 활성', value: stats.activeToday.toLocaleString() + '명', icon: '🟢', trend: '+8.1%' }, { label: '이번달 매출', value: (stats.revenue / 10000).toFixed(0) + '만원', icon: '💰', trend: `+${stats.growthRate}%` }, { label: '성장률', value: stats.growthRate + '%', icon: '📈', trend: 'vs 지난달' }, >];
container.innerHTML = statItems.map(({ label, value, icon, trend })
  => `
<div class="stat-card"> <span class="stat-icon">${icon}</span> <div class="stat-info"> <div class="stat-value">${value}</div> <div class="stat-label">${label}</div> <div class="stat-trend">${trend}</div> </div> </div> `).join('');

}

/* ─── 주문 테이블 렌더링 ─── */

function renderOrderTable(orders, filter = 'all') {

  const statusMap = { pending: { text: '결제 대기', cls: 'badge-warning' }, shipped: { text: '배송 중', cls: 'badge-info' }, delivered: { text: '배송 완료', cls: 'badge-success' }, cancelled: { text: '취소됨', cls: 'badge-danger' }, >}; const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter); const tbody = document.querySelector('#order-table tbody');
tbody.innerHTML = filtered.map(order => { const st = statusMap[order.status]; const formattedAmount = order.amount.toLocaleString() + '원'; const formattedDate = new
  Date(order.date).toLocaleDateString('ko-KR'); return ` <tr> <td>${order.id}</td> <td>${order.user}</td> <td>${order.product}</td> <td class="text-right">${formattedAmount}</td> <td><span class="badge
  ${st.cls}">${st.text}</span></td> <td>${formattedDate}</td> <td> <button class="btn-sm" data-order-id="${order.id}">상세</button> </td> </tr> `; }).join(''); // 합계 행 const total = filtered.reduce((s, o) => s + o.amount, 0);
tbody.insertAdjacentHTML('beforeend', ` <tr class="table-footer"> <td colspan="3"><strong>합계
  (${filtered.length}건)</strong></td> <td
  class="t
ext-right"><strong>${total.toLocaleString()}원</strong></td> <td colspan="3"></td> </tr> `);

}

/* ─── 간단한 막대 차트 (CSS 기반) ─── */

function renderChart(chartData) {

  const maxRevenue = Math.max(...chartData.map(d => d.revenue)); const container = document.getElementById('chart-container');
container.innerHTML = ` <div class="chart"> ${chartData.map(d => ` <div class="chart-bar-wrap"> <div class="chart-bar" style="height: ${(d.revenue / maxRevenue * 100).toFixed(1)}%" title="${d.month}: ${d.revenue.toLocaleString()}원 (주문
  ${d.orders}건)"> </div> <span class="chart-label">${d.month}</span> <span
  class="chart-value">${(d.revenue/10000).toFixed(0)}만</span> </div> `).join('')}
</div> `;

}

/* ─── 필터 UI ─── */

document.querySelectorAll('.order-filter-btn').forEach(btn => {

  btn.addEventListener('click', function() { document.querySelectorAll('.order-filter-btn')
.forEach(b => b.classList.remove('active'));
this.classList.add('active');
renderOrderTable(dashboardData.recentOrders, this.dataset.filter); });

});

/* ─── 초기 렌더링 ─── */

renderStats(dashboardData.stats);

renderOrderTable(dashboardData.recentOrders);

renderChart(dashboardData.chartData);

/* ─── 데이터 내보내기 (JSON 다운로드) ─── */

document.getElementById('export-btn')?.addEventListener('click', () => {

  const json = JSON.stringify(dashboardData, null, 2); const blob = new Blob([json], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a');
a.href = url;
a.download = `dashboard-${new
  Date().toISOString().slice(0,10)}.json`;
a.click();
URL.revokeObjectURL(url);

});