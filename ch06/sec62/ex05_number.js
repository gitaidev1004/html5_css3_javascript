/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.2 (2) 숫자(Number)
 *  정수·부동소수점·BigInt·Math 객체
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex05_number.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── 숫자 기본 ── */
const n1 = 42;           // 정수
const n2 = 3.14;         // 부동소수점
const n3 = 1_000_000;    // 숫자 구분자 (ES2021) — 1000000과 동일
const n4 = 0xFF;         // 16진수 = 255
const n5 = 0b1111;       // 2진수 = 15
const n6 = 0o17;         // 8진수 = 15
const n7 = 1e6;          // 지수 표기 = 1000000
const n8 = 9007199254740991n; // BigInt (2^53-1 초과 정수)

/* 특수 숫자값 */
Infinity;                // 양의 무한대
-Infinity;               // 음의 무한대
NaN;                     // Not a Number (숫자 연산 실패)
Number.MAX_SAFE_INTEGER; // 9007199254740991 (2^53-1)
Number.MIN_SAFE_INTEGER; // -9007199254740991
Number.EPSILON;          // 2.220446049250313e-16 (부동소수점 오차)

/* 부동소수점 주의사항 */
0.1 + 0.2;               // 0.30000000000000004 (IEEE 754 부동소수점 오차!)
(0.1 + 0.2).toFixed(1);  // '0.3' — toFixed로 해결
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON; // true — epsilon 비교

/* ── Number 메서드 ── */
const num = 123.456;
num.toFixed(2);          // '123.46' (반올림, 문자열 반환)
num.toPrecision(5);      // '123.46' (유효숫자 5개)
num.toString();          // '123.456'
num.toString(2);         // 2진수 문자열
num.toString(16);        // 16진수 문자열

/* ── 타입 변환 ── */
Number('42');            // 42
Number('3.14');          // 3.14
Number('');              // 0
Number('abc');           // NaN
Number(true);            // 1
Number(false);           // 0
Number(null);            // 0
Number(undefined);       // NaN

parseInt('42px');        // 42 (앞 숫자만 추출)
parseFloat('3.14em');    // 3.14
parseInt('0xFF', 16);   // 255 (16진수 파싱)

/* NaN 확인 */
isNaN('abc');            // true
Number.isNaN('abc');     // false (더 정확: NaN 값만 true)
Number.isNaN(NaN);       // true
Number.isFinite(Infinity); // false
Number.isInteger(3.0);   // true

/* ── Math 객체 ── */
Math.abs(-5);            // 5 (절댓값)
Math.ceil(4.1);          // 5 (올림)
Math.floor(4.9);         // 4 (내림)
Math.round(4.5);         // 5 (반올림)
Math.trunc(4.9);         // 4 (소수 버림)
Math.max(1, 5, 3);       // 5
Math.min(1, 5, 3);       // 1
Math.pow(2, 10);         // 1024 (거듭제곱, 2**10과 동일)
Math.sqrt(16);           // 4 (제곱근)
Math.cbrt(27);           // 3 (세제곱근)
Math.random();           // 0 이상 1 미만 랜덤 실수
Math.floor(Math.random() * 6) + 1; // 1~6 랜덤 정수 (주사위)
Math.PI;                 // 3.141592653589793
Math.E;                  // 2.718281828459045
Math.log(Math.E);        // 1 (자연로그)
Math.log2(1024);         // 10
Math.log10(1000);        // 3