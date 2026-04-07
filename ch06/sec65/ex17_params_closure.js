/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.5 (2) 매개변수·반환값
 *  기본값·나머지·클로저·커링
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex17_params_closure.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── 기본 매개변수(Default Parameter, ES6) ── */
function createUser(name, role = 'user', isActive = true) {
return { name, role, isActive };
}
createUser('홍길동');                 // { name:'홍길동', role:'user', isActive:true }
createUser('관리자', 'admin');        // { name:'관리자', role:'admin', isActive:true }
createUser('탈퇴', 'user', false);   // { name:'탈퇴', role:'user', isActive:false }

// 기본값으로 함수 호출 결과 사용
function getDefaultDate() { return new Date().toISOString(); }
function createPost(title, createdAt = getDefaultDate()) {
return { title, createdAt };
}

/* ── 나머지 매개변수(Rest Parameter, ES6) ── */
// 반드시 마지막 매개변수
function sum(...numbers) {
return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));          // 6
console.log(sum(1, 2, 3, 4, 5));    // 15
console.log(sum());                 // 0

function log(level, ...messages) {
console.log(`[${level}]`, ...messages);
}
log('INFO', '서버 시작', '포트:', 3000);
// [INFO] 서버 시작 포트: 3000

/* ── arguments 객체 (레거시, 화살표 함수에서 없음) ── */
function oldStyle() {
console.log(arguments);         // 유사 배열 객체
console.log([...arguments]);    // 배열로 변환
}
// 현대 코드에서는 나머지 매개변수(...args) 사용 권장

/* ── 스프레드 연산자(...): 함수 인자 전달 ── */
const nums = [3, 1, 4, 1, 5, 9, 2, 6];
console.log(Math.max(...nums));     // 9 (배열을 개별 인자로 펼침)
console.log(Math.min(...nums));     // 1

function addThree(a, b, c) { return a + b + c; }
const args = [10, 20, 30];
addThree(...args);                  // 60

/* ── 객체/배열 구조 분해 매개변수 ── */
// 객체 구조 분해
function displayUser({ name, age, role = 'user' }) {
return `${name} (${age}세, ${role})`;
}
displayUser({ name:'홍길동', age:28, role:'admin' });
// '홍길동 (28세, admin)'

// 배열 구조 분해
function firstAndLast([first, ...rest]) {
return { first, last: rest[rest.length - 1] };
}
firstAndLast([1, 2, 3, 4, 5]);    // { first:1, last:5 }

/* ── 반환값 ── */

// 단일 값 반환
function add(a, b) { return a + b; }

// 복수 값 반환: 객체 또는 배열로 감싸기
function minMax(arr) {
return {
min: Math.min(...arr),
max: Math.max(...arr),
range: Math.max(...arr) - Math.min(...arr)
};
}
const { min, max, range } = minMax([3,1,4,1,5,9,2,6]);
console.log(min, max, range);  // 1 9 8

// 조건부 반환 (Early Return 패턴)
function divide(a, b) {
if (b === 0) return null;  // Early Return: 오류 조건 먼저 처리
return a / b;
}

/* ── 클로저(Closure) ── */
// 함수가 선언될 때의 렉시컬 환경을 기억
function makeCounter(initialValue = 0) {
let count = initialValue;   // 클로저로 보호된 상태
return {
increment() { return ++count; },
decrement() { return --count; },
reset()     { count = initialValue; return count; },
getCount()  { return count; },
};
}
const counter1 = makeCounter(0);
const counter2 = makeCounter(100);
counter1.increment(); // 1
counter1.increment(); // 2
counter2.increment(); // 101
console.log(counter1.getCount()); // 2 (counter2와 독립적)
console.log(counter2.getCount()); // 101

/* 클로저로 private 변수 구현 */
function createBankAccount(initialBalance) {
let balance = initialBalance;  // 외부 접근 불가
return {
deposit(amount) {
if (amount <= 0) throw new Error('입금액은 양수여야 합니다.');
balance += amount;
return balance;
},
withdraw(amount) {
if (amount > balance) throw new Error('잔액 부족');
balance -= amount;
return balance;
},
getBalance() { return balance; }
};
}
const account = createBankAccount(1000);
account.deposit(500);    // 1500
account.withdraw(200);   // 1300
// account.balance       // undefined (직접 접근 불가)
console.log(account.getBalance()); // 1300

/* ── 커링(Currying) ── */
// 다중 인자 함수를 단일 인자 함수의 체인으로 변환
const curry = fn => {
return function curried(...args) {
if (args.length >= fn.length) return fn(...args);
return (...moreArgs) => curried(...args, ...moreArgs);
};
};

const add3 = curry((a, b, c) => a + b + c);
add3(1)(2)(3);         // 6
add3(1, 2)(3);         // 6
add3(1)(2, 3);         // 6
add3(1, 2, 3);         // 6

// 실용적인 커링 예시
const multiply = curry((a, b) => a * b);
const double   = multiply(2);    // 인자 하나 미리 적용
const triple   = multiply(3);
[1,2,3,4,5].map(double);         // [2,4,6,8,10]
[1,2,3,4,5].map(triple);         // [3,6,9,12,15]