/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.4 (3) 종합 실전
 *  장바구니 데이터 처리
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex15_shopping_cart.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* 6.4 종합 실전: 쇼핑몰 장바구니 데이터 처리 */

/* ── 데이터 ── */
const products = [
{ id: 1,  name: 'HTML5 교재',          price: 28000, category: 'book',     stock: 15 },
{ id: 2,  name: 'CSS3 교재',           price: 25000, category: 'book',     stock: 8  },
{ id: 3,  name: '무선 마우스',           price: 35000, category: 'device',   stock: 3  },
{ id: 4,  name: '기계식 키보드',          price: 89000, category: 'device',   stock: 0  },
{ id: 5,  name: '모니터 받침대',          price: 42000, category: 'accessory',stock: 7  },
{ id: 6,  name: 'JavaScript 교재',      price: 32000, category: 'book',     stock: 20 },
];

const cart = [
{ productId: 1, quantity: 2 },
{ productId: 3, quantity: 1 },
{ productId: 6, quantity: 3 },
];

/* ── 1. 장바구니 상세 정보 생성 ── */
const cartDetails = cart.map(item => {
const product = products.find(p => p.id === item.productId);
if (!product) return null;
return {
...item,
name:       product.name,
unitPrice:  product.price,
totalPrice: product.price * item.quantity,
inStock:    product.stock >= item.quantity,
};
}).filter(Boolean);  // null 제거

console.table(cartDetails.map(({ name, quantity, unitPrice, totalPrice }) =>
({ 상품명: name, 수량: quantity, 단가: unitPrice, 합계: totalPrice })
));

/* ── 2. 주문 합계 계산 ── */
const subtotal    = cartDetails.reduce((sum, item) => sum + item.totalPrice, 0);
const SHIPPING    = subtotal >= 50000 ? 0 : 3000;  // 5만원 이상 무료 배송
const DISCOUNT    = subtotal >= 100000 ? subtotal * 0.1 : 0; // 10만원↑ 10% 할인
const total       = subtotal - DISCOUNT + SHIPPING;

console.log(`소계:      ${subtotal.toLocaleString()}원`);
console.log(`할인:     -${DISCOUNT.toLocaleString()}원`);
console.log(`배송비:    ${SHIPPING === 0 ? '무료' : SHIPPING.toLocaleString()+'원'}`);
console.log(`최종 합계: ${total.toLocaleString()}원`);

/* ── 3. 재고 부족 상품 확인 ── */
const outOfStock = cartDetails.filter(item => !item.inStock);
if (outOfStock.length > 0) {
console.warn('재고 부족 상품:', outOfStock.map(i => i.name).join(', '));
}

/* ── 4. 카테고리별 상품 집계 ── */
const byCategory = products.reduce((acc, p) => {
acc[p.category] = acc[p.category] || { count: 0, totalValue: 0, items: [] };
acc[p.category].count++;
acc[p.category].totalValue += p.price * p.stock;
acc[p.category].items.push(p.name);
return acc;
}, {});

for (const [cat, info] of Object.entries(byCategory)) {
console.log(`[${cat}] ${info.count}개 상품, 재고 가치: ${info.totalValue.toLocaleString()}원`);
}

/* ── 5. 가격 범위별 필터링 + 정렬 ── */
function filterAndSort(products, { minPrice = 0, maxPrice = Infinity, sortBy = 'price', order = 'asc' } = {}) {
return products
.filter(p => p.price >= minPrice && p.price <= maxPrice && p.stock > 0)
.sort((a, b) => {
const diff = a[sortBy] > b[sortBy] ? 1 : a[sortBy] < b[sortBy] ? -1 : 0;
return order === 'asc' ? diff : -diff;
});
}

const affordable = filterAndSort(products, { maxPrice: 35000, sortBy: 'price' });
console.log('3.5만원 이하 (재고 있음):', affordable.map(p => p.name));

/* ── 6. 반복문으로 재고 업데이트 ── */
function processOrder(cartItems, productList) {
const updatedProducts = [...productList];  // 원본 복사

for (const item of cartItems) {
const idx = updatedProducts.findIndex(p => p.id === item.productId);
if (idx === -1) {
console.error(`상품 ${item.productId} 없음`);
continue;
}
if (updatedProducts[idx].stock < item.quantity) {
console.error(`${updatedProducts[idx].name} 재고 부족`);
continue;
}
updatedProducts[idx] = {
...updatedProducts[idx],
stock: updatedProducts[idx].stock - item.quantity
};
console.log(`✅ ${updatedProducts[idx].name} ${item.quantity}개 주문 완료 (잔여: ${updatedProducts[idx].stock}개)`);
}
return updatedProducts;
}

const updatedProducts = processOrder(cart, products);