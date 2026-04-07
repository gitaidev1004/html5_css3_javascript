/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.4 (1) 반복문
 *  for·while·do-while·break·continue·for-of·for-in
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex13_loops.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── for 문 ── */

// 기본 구조: for (초기화; 조건; 증감) { ... }
for (let i = 0; i < 5; i++) {
console.log(i);  // 0 1 2 3 4
}

// 역순 반복
for (let i = 10; i >= 1; i--) {
process.stdout.write(i + ' ');  // 10 9 8 7 6 5 4 3 2 1
}

// 2씩 증가
for (let i = 0; i <= 10; i += 2) {
process.stdout.write(i + ' ');  // 0 2 4 6 8 10
}

/* ── while 문 ── */

// 기본: while (조건) { ... }
let n = 1;
let sum = 0;
while (n <= 100) {
sum += n;
n++;
}
console.log(`1~100 합계: ${sum}`);  // 5050

// 사용자 입력 검증 (브라우저 환경)
// let input;
// while (!input || input.trim() === '') {
//     input = prompt('이름을 입력하세요:');
// }

/* ── do-while 문 ── */

// 최소 1번 실행 보장
let attempts = 0;
do {
attempts++;
console.log(`시도 ${attempts}번`);
} while (attempts < 3);
// 출력: 시도 1번, 시도 2번, 시도 3번

/* ── break와 continue ── */

// break: 반복문 탈출
for (let i = 0; i < 10; i++) {
if (i === 5) break;
console.log(i);  // 0 1 2 3 4
}

// continue: 현재 반복 건너뜀
for (let i = 0; i < 10; i++) {
if (i % 2 === 0) continue;  // 짝수 건너뜀
console.log(i);  // 1 3 5 7 9
}

/* ── 레이블(Label): 중첩 반복문 제어 ── */
outer: for (let i = 0; i < 3; i++) {
for (let j = 0; j < 3; j++) {
if (i === 1 && j === 1) break outer;  // 바깥 for 탈출
console.log(`i=${i} j=${j}`);
}
}
// i=0 j=0, i=0 j=1, i=0 j=2, i=1 j=0 (여기서 outer 탈출)

/* ── for...of: 이터러블 값 순회 ── */
const fruits = ['사과', '바나나', '딸기', '포도'];

for (const fruit of fruits) {
console.log(fruit);  // 사과, 바나나, 딸기, 포도
}

// 인덱스가 필요하면 entries() 사용
for (const [index, fruit] of fruits.entries()) {
console.log(`${index}: ${fruit}`);  // 0:사과, 1:바나나, ...
}

// 문자열 순회
for (const char of '안녕하세요') {
console.log(char);  // 안, 녕, 하, 세, 요
}

// Map 순회
const map = new Map([['a', 1], ['b', 2], ['c', 3]]);
for (const [key, value] of map) {
console.log(`${key}=${value}`);  // a=1, b=2, c=3
}

// Set 순회
const set = new Set([10, 20, 30]);
for (const value of set) {
console.log(value);  // 10, 20, 30
}

/* ── for...in: 객체 속성 키 순회 ── */
const person = { name: '홍길동', age: 28, job: '개발자' };

for (const key in person) {
console.log(`${key}: ${person[key]}`);
// name: 홍길동, age: 28, job: 개발자
}

// 주의: for...in은 프로토타입 체인 속성도 포함
// hasOwnProperty 또는 Object.hasOwn으로 필터링
for (const key in person) {
if (Object.hasOwn(person, key)) {  // 직접 속성만
console.log(key, person[key]);
}
}
// 배열에는 for...in 비권장 (인덱스가 문자열로 나옴, 불필요한 속성 포함 가능)