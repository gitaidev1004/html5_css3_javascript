/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.2 (1) var, let, const
 *  스코프·호이스팅·TDZ·명명 규칙
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex03_var_let_const.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── var: 함수 스코프, 호이스팅, 재선언 가능 ── */
function varExample() {
if (true) {
var x = 10;  // 블록 밖에서도 접근 가능!
}
console.log(x);  // 10 (var는 블록 무시, 함수 전체가 스코프)
}

// 호이스팅(Hoisting): 선언이 스코프 최상단으로 끌어올려짐
console.log(y);   // undefined (오류 없음 — 위험한 동작)
var y = 5;
console.log(y);   // 5

// 재선언 허용 (실수로 덮어써도 오류 없음 — 위험)
var count = 1;
var count = 2;  // 오류 없이 덮어씀

/* ── let: 블록 스코프, TDZ, 재선언 불가 ── */
function letExample() {
if (true) {
let a = 10;  // 블록 안에서만 유효
}
// console.log(a);  // ReferenceError: a is not defined
}

// TDZ(Temporal Dead Zone): 선언 전 접근 불가
// console.log(b);  // ReferenceError: Cannot access 'b' before initialization
let b = 5;
console.log(b);  // 5

// 재선언 불가
// let count = 1;
// let count = 2;  // SyntaxError: Identifier 'count' has already been declared

// 재할당 가능
let score = 80;
score = 95;  // OK
console.log(score);  // 95

/* ── const: 블록 스코프, 재선언·재할당 불가 ── */
const PI = 3.14159;
// PI = 3;  // TypeError: Assignment to constant variable

// const는 반드시 선언과 동시에 초기화
// const name;  // SyntaxError: Missing initializer in const declaration

// 중요: const는 객체/배열의 내용 변경은 허용 (참조만 고정)
const person = { name: '홍길동', age: 28 };
person.age = 29;      // OK — 객체 내용 변경 가능
person.job = '개발자'; // OK — 속성 추가 가능
// person = {};        // TypeError — 참조(변수) 자체는 변경 불가

const arr = [1, 2, 3];
arr.push(4);   // OK — 배열 내용 변경 가능
// arr = [];   // TypeError

/* ── 권장 사용 패턴 ── */
const MAX_SIZE = 100;          // 상수: 대문자 스네이크케이스 관례
const apiUrl  = 'https://...'; // 변경 안 하는 값: const
const user    = { name: '홍길동' }; // 객체: const (내용 변경 가능)

let repeatCount = 0;      // 반복문 카운터: let
for (let i = 0; i < 5; i++) {  // 블록 스코프 i: let
repeatCount += i;
}
// console.log(i);  // ReferenceError — for 블록 밖 접근 불가

/* ── 변수 명명 규칙 ── */
// 1. 문자·숫자·_ (언더스코어)·$ 사용 가능
// 2. 숫자로 시작 불가
// 3. 예약어(if, for, class 등) 사용 불가
// 4. 대소문자 구별: myName과 myname은 다른 변수

// 관례 (JavaScript 커뮤니티 표준)
const userName  = '홍길동';    // 카멜케이스: 변수·함수
const MAX_COUNT = 100;          // 스네이크케이스 대문자: 상수
class UserProfile { }           // 파스칼케이스: 클래스·생성자
const _private = 'private';     // _접두사: 내부 전용 (관례)
const $el = document.getElementById('app'); // $접두사: DOM 요소 (관례)