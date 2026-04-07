/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.1 (3) 실행 방식
 *  이벤트 루프 동작 원리 + console 메서드
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex02_event_loop.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* 이벤트 루프 동작 확인 예제 */

console.log('1. 동기 코드 시작');         // Call Stack: 즉시 실행

setTimeout(function() {
console.log('3. setTimeout 콜백');    // Callback Queue → 나중에 실행
}, 0);  // 0ms이지만 비동기!

Promise.resolve().then(function() {
console.log('2.5. Promise 마이크로태스크'); // Microtask Queue → setTimeout보다 먼저
});

console.log('2. 동기 코드 끝');           // Call Stack: 즉시 실행

/* 출력 순서:
1. 동기 코드 시작
2. 동기 코드 끝
2.5. Promise 마이크로태스크  (Microtask Queue가 Callback Queue보다 우선)
3. setTimeout 콜백
*/

/* 개발자 도구 활용 */
console.log('일반 출력');
console.info('정보 메시지');
console.warn('경고 메시지');
console.error('오류 메시지');
console.table([{name:'홍길동', age:28}, {name:'김철수', age:32}]);
console.group('그룹 시작');
console.log('그룹 안 로그');
console.groupEnd();
console.time('성능 측정');
for (let i = 0; i < 1000000; i++) {}
console.timeEnd('성능 측정');