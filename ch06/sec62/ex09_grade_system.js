/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.2 (3) 종합 실전
 *  학생 성적 관리 시스템
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex09_grade_system.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* 6.2 종합 실전: 학생 성적 관리 데이터 처리 */

/* ── 데이터 정의 ── */
const students = [
{ id: 1, name: '홍길동', scores: { korean: 85, english: 90, math: 78 }, grade: 'A' },
{ id: 2, name: '김철수', scores: { korean: 72, english: 68, math: 95 }, grade: 'B' },
{ id: 3, name: '이영희', scores: { korean: 91, english: 88, math: 82 }, grade: 'A' },
{ id: 4, name: '박민준', scores: { korean: 65, english: 70, math: 60 }, grade: 'C' },
{ id: 5, name: '정수연', scores: { korean: 88, english: 95, math: 91 }, grade: 'A' },
];

/* ── 1. 각 학생 평균 점수 계산 ── */
const withAvg = students.map(student => {
const { korean, english, math } = student.scores;
const avg = (korean + english + math) / 3;
return { ...student, avg: Math.round(avg * 10) / 10 };
});
console.log('평균 포함:', withAvg[0]); // { id:1, name:'홍길동', avg:84.3, ... }

/* ── 2. 성적 우수자 필터링 (평균 85점 이상) ── */
const topStudents = withAvg
.filter(s => s.avg >= 85)
.sort((a, b) => b.avg - a.avg)  // 내림차순 정렬
.map(({ name, avg, grade }) => `${name}: ${avg}점 (${grade})`);

console.log('우수자:', topStudents);
// ['정수연: 91.3점 (A)', '이영희: 87점 (A)', ...]

/* ── 3. 과목별 최고점자 ── */
const subjects = ['korean', 'english', 'math'];
const subjectNames = { korean: '국어', english: '영어', math: '수학' };

const topBySubject = Object.fromEntries(
subjects.map(subject => {
const top = students.reduce((best, s) =>
s.scores[subject] > best.scores[subject] ? s : best
);
return [subjectNames[subject], { name: top.name, score: top.scores[subject] }];
})
);
console.log('과목별 최고:', topBySubject);
// { 국어: {name:'이영희', score:91}, 영어: {name:'정수연', score:95}, ... }

/* ── 4. 학점별 학생 수 집계 ── */
const gradeCount = students.reduce((acc, s) => {
acc[s.grade] = (acc[s.grade] || 0) + 1;
return acc;
}, {});
console.log('학점 분포:', gradeCount); // { A:3, B:1, C:1 }

/* ── 5. 전체 평균 계산 ── */
const totalAvg = withAvg.reduce((sum, s) => sum + s.avg, 0) / withAvg.length;
console.log(`전체 평균: ${totalAvg.toFixed(1)}점`);

/* ── 6. 성적표 출력 ── */
console.table(
withAvg.map(({ name, scores: { korean, english, math }, avg, grade }) =>
({ 이름: name, 국어: korean, 영어: english, 수학: math,
평균: avg, 학점: grade })
)
);

/* ── 7. ID로 학생 검색 ── */
function findStudent(id) {
return students.find(s => s.id === id) ?? null;
}
const found = findStudent(3);
console.log(found?.name);  // '이영희'

/* ── 8. 중복 없는 학점 목록 ── */
const uniqueGrades = [...new Set(students.map(s => s.grade))].sort();
console.log('학점 종류:', uniqueGrades);  // ['A', 'B', 'C']

/* ── 9. Map으로 ID → 학생 매핑 ── */
const studentMap = new Map(students.map(s => [s.id, s]));
console.log(studentMap.get(2)?.name);  // '김철수'