/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.3 (3) 종합 실전
 *  BMI 계산기·성적 등급·권한 체크
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex12_bmi_grade.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* 6.3 종합 실전: BMI 계산기·등급 판정·월별 일수 계산 */

/* ── 1. BMI 계산기 ── */
function calcBMI(weightKg, heightCm) {
if (typeof weightKg !== 'number' || typeof heightCm !== 'number') {
throw new TypeError('체중과 신장은 숫자여야 합니다.');
}
if (weightKg <= 0 || heightCm <= 0) {
throw new RangeError('체중과 신장은 양수여야 합니다.');
}
const heightM = heightCm / 100;
const bmi     = weightKg / (heightM ** 2);

let category;
if      (bmi < 18.5)             category = '저체중';
else if (bmi < 23)               category = '정상 체중';
else if (bmi < 25)               category = '과체중';
else if (bmi < 30)               category = '1단계 비만';
else                             category = '2단계 이상 비만';

return {
bmi:      Math.round(bmi * 10) / 10,
category,
message:  `BMI ${Math.round(bmi * 10) / 10} — ${category}`
};
}

console.log(calcBMI(70, 175)); // { bmi:22.9, category:'정상 체중', ... }
console.log(calcBMI(90, 170)); // { bmi:31.1, category:'2단계 이상 비만', ... }

/* ── 2. 성적 등급 판정 (switch 활용) ── */
function getLetterGrade(score) {
if (score < 0 || score > 100) return '점수 범위 오류';

// 10으로 나눈 몫으로 switch (10점 단위 분기)
switch (Math.floor(score / 10)) {
case 10:
case 9: return 'A';
case 8: return 'B';
case 7: return 'C';
case 6: return 'D';
default: return 'F';
}
}

[100, 95, 85, 75, 65, 55, 0].forEach(s =>
console.log(`${s}점: ${getLetterGrade(s)}`)  // 100→A, 95→A, 85→B ...
);

/* ── 3. 월별 일수 계산 (윤년 포함) ── */
function getDaysInMonth(year, month) {
// month: 1~12
if (month < 1 || month > 12) return null;

// 윤년 판별: 4의 배수이면서 100의 배수가 아니거나, 400의 배수
const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

switch (month) {
case 1: case 3: case 5: case 7:
case 8: case 10: case 12:
return 31;
case 4: case 6: case 9: case 11:
return 30;
case 2:
return isLeap ? 29 : 28;
}
}

console.log(getDaysInMonth(2024, 2)); // 29 (2024년 윤년)
console.log(getDaysInMonth(2023, 2)); // 28
console.log(getDaysInMonth(2024, 1)); // 31

/* ── 4. 로그인 권한 체크 (복합 조건) ── */
const users = [
{ id: 1, name: '관리자', role: 'admin',  isActive: true  },
{ id: 2, name: '홍길동', role: 'user',   isActive: true  },
{ id: 3, name: '탈퇴자', role: 'user',   isActive: false },
];

function checkPermission(userId, requiredRole) {
const user = users.find(u => u.id === userId);

if (!user)              return { ok: false, reason: '존재하지 않는 사용자' };
if (!user.isActive)     return { ok: false, reason: '비활성화된 계정' };

const roleLevel = { admin: 3, manager: 2, user: 1 };
const userLevel = roleLevel[user.role]     ?? 0;
const reqLevel  = roleLevel[requiredRole]  ?? 0;

if (userLevel < reqLevel) {
return { ok: false, reason: `권한 부족 (현재: ${user.role}, 필요: ${requiredRole})` };
}
return { ok: true, reason: '접근 허용' };
}

console.log(checkPermission(1, 'admin'));   // { ok:true, reason:'접근 허용' }
console.log(checkPermission(2, 'admin'));   // { ok:false, reason:'권한 부족...' }
console.log(checkPermission(3, 'user'));    // { ok:false, reason:'비활성화된 계정' }
console.log(checkPermission(99, 'user'));   // { ok:false, reason:'존재하지 않는 사용자' }