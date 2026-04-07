/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.5 (3) 종합 실전
 *  유틸리티 라이브러리(debounce·throttle·memoize)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex18_utils_library.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* 6.5 종합 실전: 실전 수준 유틸리티 함수 라이브러리 */

/* ─── 문자열 유틸리티 ─── */
const StringUtils = (() => {
// 카멜케이스 → 케밥케이스
const toKebab = str =>
str.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');

// 케밥케이스 → 카멜케이스
const toCamel = str =>
str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

// 문자열 말줄임
const truncate = (str, maxLen = 50, suffix = '...') => {
if (str.length <= maxLen) return str;
return str.slice(0, maxLen - suffix.length) + suffix;
};

// 숫자 포맷팅 (통화)
const formatCurrency = (amount, currency = 'KRW', locale = 'ko-KR') =>
new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);

// 날짜 포맷팅
const formatDate = (date, format = 'YYYY-MM-DD') => {
const d  = date instanceof Date ? date : new Date(date);
const pad = n => String(n).padStart(2, '0');
return format
.replace('YYYY', d.getFullYear())
.replace('MM',   pad(d.getMonth() + 1))
.replace('DD',   pad(d.getDate()))
.replace('HH',   pad(d.getHours()))
.replace('mm',   pad(d.getMinutes()))
.replace('ss',   pad(d.getSeconds()));
};

return { toKebab, toCamel, truncate, formatCurrency, formatDate };
})();

console.log(StringUtils.toKebab('myVariableName'));    // 'my-variable-name'
console.log(StringUtils.toCamel('my-variable-name')); // 'myVariableName'
console.log(StringUtils.truncate('JavaScript 완전 정복 가이드', 15)); // 'JavaScript 완전...'
console.log(StringUtils.formatCurrency(28000));        // '₩28,000'
console.log(StringUtils.formatDate(new Date(), 'YYYY년 MM월 DD일')); // '2024년 03월 15일'

/* ─── 배열 유틸리티 ─── */
const ArrayUtils = (() => {
// 배열을 n개씩 청크로 분할
const chunk = (arr, size) => {
const chunks = [];
for (let i = 0; i < arr.length; i += size) {
chunks.push(arr.slice(i, i + size));
}
return chunks;
};

// 배열 섞기 (Fisher-Yates Shuffle)
const shuffle = arr => {
const result = [...arr];
for (let i = result.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[result[i], result[j]] = [result[j], result[i]];
}
return result;
};

// 랜덤 샘플 추출
const sample = (arr, n = 1) => shuffle(arr).slice(0, n);

// 배열 그룹화
const groupBy = (arr, keyFn) =>
arr.reduce((groups, item) => {
const key = keyFn(item);
(groups[key] = groups[key] || []).push(item);
return groups;
}, {});

// 유일한 값 추출 (deep 비교 포함)
const uniqueBy = (arr, keyFn) => {
const seen = new Set();
return arr.filter(item => {
const key = keyFn(item);
if (seen.has(key)) return false;
seen.add(key);
return true;
});
};

// 배열 합집합·교집합·차집합
const union        = (a, b) => [...new Set([...a, ...b])];
const intersection = (a, b) => a.filter(x => b.includes(x));
const difference   = (a, b) => a.filter(x => !b.includes(x));

// 배열 평균
const avg = arr => arr.reduce((s, n) => s + n, 0) / arr.length;

return { chunk, shuffle, sample, groupBy, uniqueBy, union, intersection, difference, avg };
})();

console.log(ArrayUtils.chunk([1,2,3,4,5,6,7], 3));
// [[1,2,3],[4,5,6],[7]]

const people = [
{name:'홍길동', dept:'개발'},
{name:'김철수', dept:'디자인'},
{name:'이영희', dept:'개발'},
{name:'박민준', dept:'기획'},
];
console.log(ArrayUtils.groupBy(people, p => p.dept));
// { 개발:[홍길동,이영희], 디자인:[김철수], 기획:[박민준] }

console.log(ArrayUtils.union([1,2,3], [3,4,5]));        // [1,2,3,4,5]
console.log(ArrayUtils.intersection([1,2,3],[3,4,5]));  // [3]
console.log(ArrayUtils.difference([1,2,3],[3,4,5]));    // [1,2]

/* ─── 함수 유틸리티 ─── */
// 디바운스: 연속 호출 중 마지막 호출만 실행
function debounce(fn, delay) {
let timer;
return function(...args) {
clearTimeout(timer);
timer = setTimeout(() => fn.apply(this, args), delay);
};
}

// 쓰로틀: 지정 시간 내 최대 1번 실행
function throttle(fn, interval) {
let lastTime = 0;
return function(...args) {
const now = Date.now();
if (now - lastTime >= interval) {
lastTime = now;
return fn.apply(this, args);
}
};
}

// 메모이제이션: 계산 결과 캐싱
function memoize(fn) {
const cache = new Map();
return function(...args) {
const key = JSON.stringify(args);
if (cache.has(key)) return cache.get(key);
const result = fn.apply(this, args);
cache.set(key, result);
return result;
};
}

// 피보나치 메모이제이션
const fib = memoize(function(n) {
if (n <= 1) return n;
return fib(n - 1) + fib(n - 2);
});
console.log(fib(40)); // 102334155 (메모이제이션 없이 매우 느림)

// 실전 활용
const handleSearch = debounce(function(query) {
console.log(`검색: ${query}`);  // 0.3초 내 연속 입력 시 마지막만 실행
}, 300);

const handleScroll = throttle(function() {
console.log('스크롤 이벤트');  // 100ms마다 최대 1번 실행
}, 100);