/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.2 (2) 배열(Array)
 *  생성·추가·제거·정렬·구조분해·스프레드
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex06_array.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── 배열 생성 ── */
const arr1 = [1, 2, 3, 4, 5];           // 배열 리터럴 (권장)
const arr2 = new Array(5);               // 길이 5의 빈 배열
const arr3 = new Array(1, 2, 3);         // [1, 2, 3]
const arr4 = Array.from('hello');        // ['h','e','l','l','o']
const arr5 = Array.from({length:5}, (_,i) => i+1); // [1,2,3,4,5]
const arr6 = [...arr1, ...arr3];         // 스프레드로 합치기

/* 인덱스 접근 */
arr1[0];                    // 1 (첫 번째 요소)
arr1[arr1.length - 1];      // 5 (마지막 요소)
arr1.at(-1);                // 5 (음수 인덱스, ES2022)
arr1.at(-2);                // 4

/* ── 배열 추가·제거 ── */
const fruits = ['사과', '바나나', '딸기'];
fruits.push('포도');         // 끝에 추가 → ['사과','바나나','딸기','포도']
fruits.pop();                // 끝 요소 제거 → '포도' 반환
fruits.unshift('망고');      // 앞에 추가 → ['망고','사과','바나나','딸기']
fruits.shift();              // 앞 요소 제거 → '망고' 반환
fruits.splice(1, 1, '키위'); // 1번 인덱스에서 1개 제거 후 '키위' 삽입

/* ── 배열 변환 (원본 유지 메서드들) ── */
const numbers = [3, 1, 4, 1, 5, 9, 2, 6];

// 정렬
[...numbers].sort();                         // 문자열 정렬 (주의: [1,10,2] 순서)
[...numbers].sort((a, b) => a - b);          // 오름차순 숫자 정렬
[...numbers].sort((a, b) => b - a);          // 내림차순 숫자 정렬
[...numbers].toSorted((a,b)=>a-b);           // 원본 유지 정렬 (ES2023)

// 뒤집기
[...numbers].reverse();       // 원본 변경
[...numbers].toReversed();    // 원본 유지 (ES2023)

// 추출
numbers.slice(2, 5);          // [4, 1, 5] (원본 유지)

// 검색
numbers.indexOf(5);           // 4 (인덱스)
numbers.includes(9);          // true
numbers.find(n => n > 5);     // 9 (첫 번째 조건 충족 요소)
numbers.findIndex(n => n > 5);// 5 (첫 번째 조건 충족 인덱스)
numbers.findLast(n => n > 3); // 6 (뒤에서 첫 번째, ES2023)

// 변환
numbers.map(n => n * 2);      // 각 요소를 2배로
numbers.filter(n => n > 3);   // 3보다 큰 요소만
numbers.reduce((sum, n) => sum + n, 0);  // 합계
numbers.forEach(n => console.log(n));   // 각 요소 출력 (반환값 없음)

// 평탄화
[[1,2],[3,[4,5]]].flat();      // [1, 2, 3, [4, 5]] (1단계 평탄화)
[[1,2],[3,[4,5]]].flat(Infinity); // [1,2,3,4,5] (완전 평탄화)
[1,2,3].flatMap(n => [n, n*2]); // [1,2,2,4,3,6] (map + flat 1단계)

// 판별
numbers.every(n => n > 0);    // true (모든 요소 양수?)
numbers.some(n => n > 8);     // true (하나라도 8 초과?)

// 결합·분리
numbers.join(', ');           // '3, 1, 4, 1, 5, 9, 2, 6'
[...arr1, ...arr3];           // 스프레드로 합치기
Array.isArray(numbers);       // true

/* ── 구조 분해 할당(Destructuring) ── */
const [first, second, ...rest] = [10, 20, 30, 40, 50];
// first=10, second=20, rest=[30,40,50]

const [a, , c] = [1, 2, 3]; // 두 번째 요소 건너뜀
// a=1, c=3

// 기본값
const [x = 0, y = 0] = [5];  // x=5, y=0(기본값)

// 값 교환 (swap)
let p = 1, q = 2;
[p, q] = [q, p];             // p=2, q=1