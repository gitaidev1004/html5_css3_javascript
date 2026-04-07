/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  HTML5 + CSS3 + JavaScript 입문 & 실무
 *  제6장  JavaScript 기초
 *  6.2 (2) 객체(Object)
 *  생성·접근·메서드·Map·Set·구조분해
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  실행 방법:
 *    브라우저 : 같은 폴더의 index.html을 열고 F12 → Console 탭 확인
 *    Node.js  : node ex07_object.js
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/* ── 객체 생성 ── */
// 1. 객체 리터럴 (가장 일반적)
const person = {
name:    '홍길동',
age:     28,
email:   'hong@example.com',
address: { city: '서울', district: '강남구' },   // 중첩 객체
hobbies: ['독서', '코딩', '등산'],               // 배열 속성
greet:   function() {                            // 메서드
return `안녕하세요, ${this.name}입니다.`;
},
// 메서드 단축 문법 (ES6)
introduce() {
return `저는 ${this.age}세입니다.`;
}
};

/* 속성 접근 */
person.name;              // '홍길동' (점 표기법)
person['age'];            // 28 (괄호 표기법 — 동적 키 접근 시 필요)
person.address.city;      // '서울' (중첩 객체)
person.greet();           // '안녕하세요, 홍길동입니다.'

/* 옵셔널 체이닝(?.) — ES2020 */
person?.address?.city;    // '서울' (없으면 undefined, 오류 없음)
person?.phone?.mobile;    // undefined (phone이 없어도 오류 없음)

/* 속성 추가·수정·삭제 */
person.job = '개발자';    // 속성 추가
person.age = 29;          // 속성 수정
delete person.email;      // 속성 삭제

/* ── 객체 유용한 메서드 ── */
Object.keys(person);         // ['name','age','address','hobbies','greet','introduce','job']
Object.values(person);       // 값들의 배열
Object.entries(person);      // [['name','홍길동'], ['age',29], ...] 쌍의 배열
Object.assign({}, person);   // 얕은 복사
Object.freeze(person);       // 객체 동결 (수정 불가)
Object.isFrozen(person);     // true
Object.hasOwn(person, 'name'); // true (ES2022, hasOwnProperty 대체)

/* ── 구조 분해 할당 ── */
const { name, age, address: { city } } = person;
// name='홍길동', age=29, city='서울'

// 별칭(alias) 지정
const { name: userName, age: userAge = 0 } = person;
// userName='홍길동', userAge=29

// 나머지 속성
const { name: n, ...others } = person;
// n='홍길동', others={age,address,hobbies,...}

/* ── 스프레드 연산자 ── */
const updated = { ...person, age: 30, job: '시니어 개발자' };
// person은 변경 없이 새 객체 생성

const merged = { ...obj1, ...obj2 };  // 두 객체 합치기

/* ── 단축 속성(Shorthand) & 계산된 속성명 ── */
const name2 = '김철수';
const age2  = 32;

// 단축 속성: 변수명 = 속성명일 때
const user = { name2, age2 };  // { name2: '김철수', age2: 32 }

// 계산된 속성명
const key = 'color';
const theme = { [key]: 'blue', [`${key}Dark`]: 'navy' };
// { color: 'blue', colorDark: 'navy' }

/* ── Map 과 Set ── */
// Map: 키 타입 자유, 삽입 순서 보장
const map = new Map();
map.set('name', '홍길동');
map.set(42, '숫자 키도 가능');
map.set({id:1}, '객체 키도 가능');
map.get('name');     // '홍길동'
map.has('name');     // true
map.size;            // 3
map.delete('name');

// Set: 중복 없는 값 집합
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log([...set]); // [1, 2, 3] (중복 제거)
set.add(4);
set.has(3);   // true
set.size;     // 4

// 배열 중복 제거에 Set 활용
const unique = [...new Set([1,2,2,3,4,3,5])]; // [1,2,3,4,5]