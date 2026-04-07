/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.5 (1) 함수 선언식·표현식·화살표
 *  호이스팅·IIFE·고차함수·async
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex16_function_types.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── 1. 함수 선언식 — 호이스팅 지원 ── */
greet('홍길동');  // '안녕하세요, 홍길동님!' — 선언 전 호출 가능(호이스팅)

function greet(name) {
return `안녕하세요, ${name}님!`;
}

/* ── 2. 함수 표현식 — 호이스팅 없음 ── */
// greetExpr('홍길동'); // TypeError: greetExpr is not a function

const greetExpr = function(name) {   // 익명 함수 표현식
return `안녕하세요, ${name}님!`;
};

const greetNamed = function greetFn(name) {  // 기명 함수 표현식
// 내부에서 greetFn으로 재귀 호출 가능
return `안녕하세요, ${name}님!`;
};

/* ── 3. 화살표 함수(Arrow Function, ES6) ── */

// 기본 형태: (params) => { return value; }
const add = (a, b) => { return a + b; };

// 단일 표현식: return과 {} 생략 가능 (암묵적 반환)
const add2 = (a, b) => a + b;

// 매개변수 1개: 괄호 생략 가능
const double = n => n * 2;

// 매개변수 없음: 빈 괄호 필수
const getTime = () => new Date().toLocaleTimeString();

// 객체 리터럴 반환: () 로 감싸야 함
const makeUser = (name, age) => ({ name, age });
// {} 만 쓰면 함수 블록으로 해석됨 — 주의!

/* 화살표 함수의 this: 렉시컬 this */
const timer = {
count: 0,
start() {
// 화살표 함수는 자신의 this 없음 → 외부(timer)의 this 사용
setInterval(() => {
this.count++;  // this.count 정상 동작
console.log(this.count);
}, 1000);
},
// 일반 function이었다면: this = global(window)로 동작 (버그 발생)
};

/* ── 4. IIFE (Immediately Invoked Function Expression) ── */
(function() {
const privateVar = '외부에서 접근 불가';
console.log('IIFE 실행!');
console.log(privateVar);
})();  // () 로 즉시 호출

// 화살표 IIFE
(() => {
console.log('화살표 IIFE');
})();

// 결과를 변수에 저장
const config = (function() {
const secret = 'mysecretkey';  // 외부 노출 안됨
return { getKey: () => secret.slice(0, 4) + '...', env: 'production' };
})();
console.log(config.env);      // 'production'
console.log(config.getKey()); // 'myse...'

/* ── 5. 고차 함수와 콜백 ── */

// 함수를 인자로 받는 함수 (콜백 패턴)
function applyTwice(fn, value) {
return fn(fn(value));
}
console.log(applyTwice(double, 3));  // 12 (3→6→12)

// 함수를 반환하는 함수 (팩토리 패턴)
function multiplier(factor) {
return n => n * factor;  // 클로저: factor 기억
}
const triple  = multiplier(3);
const quadruple = multiplier(4);
console.log(triple(5));    // 15
console.log(quadruple(5)); // 20

/* ── 6. 제너레이터 함수 ── */
function* idGenerator() {
let id = 1;
while (true) {
yield id++;  // 실행 중단, id 반환
}
}
const gen = idGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3

// 유한 제너레이터
function* range(start, end, step = 1) {
for (let i = start; i <= end; i += step) {
yield i;
}
}
console.log([...range(1, 10, 2)]); // [1,3,5,7,9]

/* ── 7. async 함수 ── */
async function fetchUser(id) {
try {
const response = await fetch(`/api/users/${id}`);
if (!response.ok) throw new Error('사용자 없음');
const user = await response.json();
return user;
} catch (error) {
console.error('오류:', error.message);
return null;
}
}
// async 함수는 항상 Promise 반환
fetchUser(1).then(user => console.log(user?.name));