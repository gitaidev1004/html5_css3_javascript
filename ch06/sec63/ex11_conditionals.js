/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.3 (2) 조건문
 *  if·else if·else·switch·삼항 연산자
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex11_conditionals.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── if / else if / else ── */

// 기본 구조
const score = 85;

if (score >= 90) {
console.log('A학점');
} else if (score >= 80) {
console.log('B학점');  // 이 블록 실행
} else if (score >= 70) {
console.log('C학점');
} else if (score >= 60) {
console.log('D학점');
} else {
console.log('F학점');
}

// 단일 문장은 중괄호 생략 가능 (권장하지 않음)
if (score >= 90) console.log('A');

// 복잡한 조건
const age = 20;
const hasId = true;
if (age >= 19 && hasId) {
console.log('입장 가능');
}

/* ── switch 문 ── */
const day = new Date().getDay(); // 0:일 1:월 2:화 ... 6:토

switch (day) {
case 0:
console.log('일요일');
break;  // break 없으면 다음 case로 fall-through!
case 1:
console.log('월요일');
break;
case 2:
console.log('화요일');
break;
case 6:
console.log('토요일');
break;
default:
console.log('평일');  // 어떤 case도 일치하지 않을 때
}

// fall-through 활용: 여러 케이스 동일 처리
switch (day) {
case 0:
case 6:
console.log('주말');  // 0이나 6일 때 모두 실행
break;
default:
console.log('평일');
}

// switch는 === 비교 사용
const input = '1';
switch (input) {
case 1:   console.log('숫자 1'); break;  // 실행 안 됨 (=== 비교)
case '1': console.log('문자열 1'); break; // 실행됨
}

/* ── 삼항 연산자 (Ternary Operator) ── */
// condition ? valueIfTrue : valueIfFalse
const isAdult = age >= 19 ? '성인' : '미성년자';

// 함수 반환값
function getGrade(score) {
return score >= 90 ? 'A' :
score >= 80 ? 'B' :
score >= 70 ? 'C' :
score >= 60 ? 'D' : 'F';
}

// JSX·템플릿 리터럴에서 자주 사용
const greeting = `안녕하세요, ${isAdult === '성인' ? '어른' : '학생'}님!`;

/* ── 옵셔널 체이닝과 조합 ── */
const user = null;
const city = user?.address?.city ?? '서울';  // user가 null이면 '서울'

/* ── 논리 연산자 조건 패턴 ── */
// && : 조건부 실행
const isLoggedIn = true;
isLoggedIn && showDashboard();   // isLoggedIn이 true면 실행

// || : 기본값
const displayName = user?.name || '게스트';