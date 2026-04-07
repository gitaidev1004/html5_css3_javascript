/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.2 (2) 문자열(String)
 *  생성·메서드 26개·정규표현식
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex04_string.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── 문자열 생성 ── */
const s1 = '홑따옴표 문자열';
const s2 = "쌍따옴표 문자열";
const s3 = `백틱 템플릿 리터럴`;  // ES6+: 표현식 삽입·여러 줄 가능

/* 이스케이프 시퀀스 */
const s4 = '줄바꿈:\n탭:\t따옴표:\'백슬래시:\\';

/* 템플릿 리터럴: ${} 안에 JS 표현식 삽입 가능 */
const name = '홍길동';
const age  = 28;
const msg  = `안녕하세요, ${name}님! 나이: ${age}세, 내년: ${age + 1}세`;

/* 여러 줄 문자열 */
const multiLine = `첫 번째 줄
두 번째 줄
세 번째 줄`;

/* ── 문자열 주요 메서드 ── */
const str = '  Hello, World!  ';

// 길이
str.length;                    // 17

// 대소문자
str.toUpperCase();             // '  HELLO, WORLD!  '
str.toLowerCase();             // '  hello, world!  '

// 공백 제거
str.trim();                    // 'Hello, World!'
str.trimStart();               // 'Hello, World!  '
str.trimEnd();                 // '  Hello, World!'

// 검색
str.includes('World');         // true
str.startsWith('  Hello');     // true
str.endsWith('!  ');           // true
str.indexOf('o');              // 5 (첫 번째 위치)
str.lastIndexOf('o');          // 9 (마지막 위치)

// 추출
str.slice(2, 7);               // 'Hello'
str.substring(2, 7);          // 'Hello'
str.at(-3);                    // '!' (음수 인덱스 — ES2022)

// 분할·결합
'a,b,c'.split(',');            // ['a', 'b', 'c']
['a', 'b', 'c'].join('-');     // 'a-b-c'

// 교체
str.replace('World', '홍길동');    // 첫 번째만 교체
str.replaceAll('l', 'L');      // 모든 'l'을 'L'로 교체 (ES2021)

// 반복·패딩
'ha'.repeat(3);                // 'hahaha'
'5'.padStart(3, '0');          // '005' (앞에 0 채우기)
'5'.padEnd(3, '0');            // '500'

// 문자 접근
str[2];                        // 'H'
str.charAt(2);                 // 'H'
str.charCodeAt(2);             // 72 (H의 유니코드 코드포인트)

// 정규표현식
'Hello World'.match(/\w+/g);   // ['Hello', 'World']
'Hello World'.search(/World/); // 6 (위치)
'abc123'.replace(/[0-9]/g, '#'); // 'abc###'