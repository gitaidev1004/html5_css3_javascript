/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.3 (1) 연산자
 *  산술·할당·비교(===vs==)·논리·단락평가
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex10_operators.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── 산술 연산자 ── */
console.log(10 % 3);       // 1 (나머지)
console.log(2 ** 8);       // 256 (2의 8제곱)
let a = 5;
console.log(a++);          // 5 (먼저 반환 후 증가)
console.log(a);            // 6
console.log(++a);          // 7 (먼저 증가 후 반환)

/* ── 비교 연산자: == vs === ── */
console.log(1  == '1');    // true  (타입 강제 변환)
console.log(1  === '1');   // false (타입 다름)
console.log(0  == false);  // true  (느슨한 비교)
console.log(0  === false); // false (엄격한 비교)
console.log('' == false);  // true  (느슨한 비교)
console.log(null == undefined); // true  (특별 규칙)
console.log(null === undefined);// false (타입 다름)

/* ── 논리 연산자 단락 평가 활용 ── */
// && : 앞이 falsy면 앞 반환, truthy면 뒤 반환
const user = { name: '홍길동', isAdmin: true };
user.isAdmin && console.log('관리자입니다.'); // 조건부 실행
const adminMenu = user.isAdmin && '<admin-panel>'; // 조건부 렌더링

// || : 앞이 falsy면 뒤 반환 (기본값 패턴)
const userName = user.name || '익명';  // name이 없으면 '익명'
const port     = process.env.PORT || 3000; // 환경변수 없으면 3000

// 주의: || 는 0이나 '' 도 falsy로 처리
const count = 0;
const result1 = count || 10;   // 10 (0은 falsy → 기본값 사용됨!)
const result2 = count ?? 10;   // 0  (null/undefined만 처리 → 의도대로)

// ?? : null/undefined일 때만 기본값
const userInput = null;
const value = userInput ?? '기본값'; // '기본값'
const empty = '' ?? '기본값';        // '' (빈 문자열은 그대로)

/* ── 논리 할당 연산자 (ES2021) ── */
let config = {};
config.theme    ??= 'light'; // null/undefined면 기본값 설정
config.debug    ||= false;   // falsy면 false 설정
config.maxItems &&= 100;     // truthy면 100으로 업데이트

/* ── 기타 연산자 ── */
// typeof
typeof 'hello';              // 'string'
typeof null;                 // 'object' (버그지만 표준)

// instanceof
[] instanceof Array;         // true
// ({}) instanceof Object;   // true  ← {}는 빈 블록으로 해석되므로 () 필요

// in 연산자 (속성 존재 여부)
'name' in { name: '홍길동' };  // true
0 in [1, 2, 3];               // true (0번 인덱스 존재)

// 비트 연산자 (정수 처리에 가끔 활용)
5 & 3;   // 1  (AND: 0101 & 0011 = 0001)
5 | 3;   // 7  (OR:  0101 | 0011 = 0111)
5 ^ 3;   // 6  (XOR: 0101 ^ 0011 = 0110)
~5;      // -6 (NOT: ~0101 = 1...11010 = -6)
5 << 1;  // 10 (왼쪽 시프트: 0101 << 1 = 1010 = 10)
10 >> 1; // 5  (오른쪽 시프트)