/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.2 (2) 타입 확인과 변환
 *  typeof·암묵적 변환·Falsy/Truthy
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex08_type_check.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── typeof 연산자 ── */
typeof 42;           // 'number'
typeof 'hello';      // 'string'
typeof true;         // 'boolean'
typeof undefined;    // 'undefined'
typeof null;         // 'object' (역사적 버그!)
typeof {};           // 'object'
typeof [];           // 'object' (배열도 object)
typeof function(){}; // 'function'
typeof Symbol();     // 'symbol'
typeof 42n;          // 'bigint'

/* 더 정확한 타입 확인 */
Array.isArray([]);                  // true (배열 확인)
null === null;                      // true (null 확인)
Number.isNaN(NaN);                  // true (NaN 확인)
Object.prototype.toString.call([]); // '[object Array]'

/* ── 암묵적 타입 변환(Type Coercion) ── */
// 숫자 + 문자열 = 문자열 (주의!)
1 + '2';    // '12' (숫자가 문자열로 변환됨)
1 + 2 + '3'; // '33' (왼쪽부터 계산: 3 + '3' = '33')
'3' - 1;    // 2 (산술 연산에서 문자열 → 숫자)
'3' * '2';  // 6

// Falsy 값 (조건문에서 false로 평가)
// false, 0, -0, 0n, '', null, undefined, NaN
if (0)     { /* 실행 안 됨 */ }
if ('')    { /* 실행 안 됨 */ }
if (null)  { /* 실행 안 됨 */ }

// Truthy 값 (위 외 모든 값)
if ('0')   { /* 실행됨 — 문자열 '0'은 truthy */ }
if ([])    { /* 실행됨 — 빈 배열도 truthy */ }
if ({})    { /* 실행됨 — 빈 객체도 truthy */ }

/* ── 명시적 타입 변환 ── */
String(42);          // '42'
String(true);        // 'true'
String(null);        // 'null'
Number('42');        // 42
Boolean(0);          // false
Boolean('hello');    // true

// 단항 + 연산자로 숫자 변환
+'42';               // 42
+true;               // 1
+false;              // 0
+null;               // 0

// 논리 이중 부정으로 boolean 변환
!!0;                 // false
!!'hello';           // true
!!null;              // false