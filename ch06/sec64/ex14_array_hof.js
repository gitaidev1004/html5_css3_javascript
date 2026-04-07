/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.4 (2) 배열 고차 함수
 *  forEach·map·filter·reduce·find·some·every
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex14_array_hof.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const students = [
{ name: '홍길동', score: 85 },
{ name: '김철수', score: 92 },
{ name: '이영희', score: 78 },
{ name: '박민준', score: 96 },
{ name: '정수연', score: 65 },
];

/* ── forEach: 부수효과 ── */
students.forEach((s, i) => {
console.log(`${i+1}. ${s.name}: ${s.score}점`);
});

/* ── map: 변환 ── */
const squared   = numbers.map(n => n ** 2);   // [1,4,9,16,25,...]
const names     = students.map(s => s.name);  // ['홍길동','김철수',...]
const withGrade = students.map(s => ({
...s,
grade: s.score >= 90 ? 'A' : s.score >= 80 ? 'B' : 'C'
}));

/* ── filter: 추출 ── */
const evens      = numbers.filter(n => n % 2 === 0);  // [2,4,6,8,10]
const topStudents = students.filter(s => s.score >= 85);
// [홍길동(85), 김철수(92), 박민준(96)]

/* ── reduce: 집계 ── */
const sum   = numbers.reduce((acc, n) => acc + n, 0);  // 55
const max   = numbers.reduce((max, n) => n > max ? n : max, -Infinity); // 10
const total = students.reduce((sum, s) => sum + s.score, 0);  // 416
const avg   = total / students.length;  // 83.2

// reduce로 그룹화
const byGrade = students.reduce((groups, s) => {
const grade = s.score >= 90 ? 'A' : s.score >= 80 ? 'B' : 'C';
groups[grade] = groups[grade] || [];
groups[grade].push(s.name);
return groups;
}, {});
// { A: ['김철수','박민준'], B: ['홍길동'], C: ['이영희','정수연'] }

/* ── find / findIndex ── */
const firstOver90 = students.find(s => s.score >= 90);
// { name:'김철수', score:92 }

const idx = students.findIndex(s => s.name === '이영희');  // 2

/* ── some / every ── */
const hasA   = students.some(s => s.score >= 90);     // true
const allPass = students.every(s => s.score >= 60);    // true
const allA   = students.every(s => s.score >= 90);     // false

/* ── 메서드 체이닝 (가장 많이 쓰는 패턴) ── */
const result = students
.filter(s => s.score >= 80)            // 80점 이상 필터
.sort((a, b) => b.score - a.score)     // 내림차순 정렬
.map((s, i) => `${i+1}위 ${s.name} (${s.score}점)`)
.join('\n');
console.log(result);
// 1위 박민준 (96점)
// 2위 김철수 (92점)
// 3위 홍길동 (85점)

/* ── flatMap 예제 ── */
const sentences = ['안녕 세상', '자바스크립트 공부', '열심히 해야지'];
const words = sentences.flatMap(s => s.split(' '));
// ['안녕','세상','자바스크립트','공부','열심히','해야지']

/* ── for...of vs forEach 차이 ── */
// forEach: return·break 불가, async/await 지원 불완전
// for...of: break·continue·return 사용 가능, async 완전 지원

// 비동기 배열 처리 — for...of 사용
async function processItems(items) {
const results = [];
for (const item of items) {
const result = await fetchData(item); // 순서 보장
results.push(result);
}
return results;
}

// 병렬 처리 — Promise.all + map
async function processParallel(items) {
return Promise.all(items.map(item => fetchData(item)));
}