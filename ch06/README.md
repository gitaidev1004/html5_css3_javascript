# 제6장 JavaScript 기초 — 소스코드 패키지

**HTML5 + CSS3 + JavaScript 입문 & 실무** 교재 6장의 전체 예제 코드입니다.  
교재 docx에 수록된 **18개 코드블록**을 실행 가능한 파일로 추출하였습니다.

---

## 🚀 빠른 시작

```
Chapter6/index.html 을 브라우저로 열기
```
→ 전체 목차 페이지에서 각 예제로 바로 이동 가능

---

## 📁 폴더 구조

```
Chapter6/
├── index.html                    ← 전체 목차 (여기서 시작!)
│
├── sec61/  6.1 JavaScript 소개
│   ├── index.html                ← 인터랙티브 뷰어
│   ├── ex01_script_loading.html  ← script 태그 로딩 방식 비교
│   └── ex02_event_loop.js        ← 이벤트 루프 동작 원리
│
├── sec62/  6.2 변수와 데이터 타입
│   ├── index.html                ← 인터랙티브 뷰어 (탭 UI)
│   ├── ex03_var_let_const.js     ← var·let·const·스코프·TDZ
│   ├── ex04_string.js            ← 문자열 생성·메서드 26개
│   ├── ex05_number.js            ← 숫자·BigInt·Math 객체
│   ├── ex06_array.js             ← 배열 생성·추가·제거·변환
│   ├── ex07_object.js            ← 객체·Map·Set·구조분해
│   ├── ex08_type_check.js        ← typeof·암묵적 변환·Falsy/Truthy
│   └── ex09_grade_system.js      ← 종합 실전: 학생 성적 관리
│
├── sec63/  6.3 연산자와 조건문
│   ├── index.html                ← 인터랙티브 뷰어
│   ├── ex10_operators.js         ← 산술·비교·논리·단락평가·??
│   ├── ex11_conditionals.js      ← if·switch·삼항·옵셔널 체이닝
│   └── ex12_bmi_grade.js         ← 종합 실전: BMI·등급·권한 체크
│
├── sec64/  6.4 반복문
│   ├── index.html                ← 인터랙티브 뷰어
│   ├── ex13_loops.js             ← for·while·do-while·for-of·for-in
│   ├── ex14_array_hof.js         ← forEach·map·filter·reduce·find
│   └── ex15_shopping_cart.js     ← 종합 실전: 장바구니 처리
│
└── sec65/  6.5 함수
    ├── index.html                ← 인터랙티브 뷰어
    ├── ex16_function_types.js    ← 선언식·표현식·화살표·IIFE·async
    ├── ex17_params_closure.js    ← 매개변수·클로저·커링
    └── ex18_utils_library.js     ← 종합 실전: 유틸리티 라이브러리
```

---

## ▶ 실행 방법

### 방법 1 — 브라우저로 실행 (권장)
```
Chapter6/index.html 을 크롬/엣지/파이어폭스로 열기
→ 각 섹션의 index.html에서 [▶ 실행] 버튼으로 코드 즉시 실행
→ F12 → Console 탭에서 console.log 출력 확인
```

### 방법 2 — Node.js로 실행
```bash
node sec62/ex03_var_let_const.js
node sec62/ex09_grade_system.js
node sec65/ex18_utils_library.js
# ...등
```

### 방법 3 — VS Code Live Server
```
1. VS Code에서 Chapter6 폴더 열기
2. index.html 탭에서 우클릭 → "Open with Live Server"
3. 브라우저에서 http://127.0.0.1:5500 접속
```

---

## 📖 예제 내용 요약

| 파일 | 주요 내용 |
|------|-----------|
| ex01 | defer·async·type=module 차이와 렌더 블로킹 해결 |
| ex02 | 이벤트 루프·Microtask Queue·Callback Queue 실행 순서 |
| ex03 | var/let/const 스코프·호이스팅·TDZ·블록 스코프 |
| ex04 | 문자열 생성·trim·slice·split·replace·padStart 등 26개 메서드 |
| ex05 | Number·부동소수점 주의·BigInt·parseInt·Math 16개 메서드 |
| ex06 | 배열 생성 6가지·push/pop/splice·sort·map·filter·reduce·구조분해 |
| ex07 | 객체 리터럴·옵셔널 체이닝·Object.keys/values/entries·Map·Set |
| ex08 | typeof 결과 12가지·Falsy 값·암묵적 타입 변환 주의사항 |
| ex09 | **실전**: 학생 성적 평균·필터·집계·학점 분포·최고점자 |
| ex10 | 산술·할당·비교(==vs===)·논리·?? 논리할당 연산자 |
| ex11 | if/else if/else·switch fall-through·삼항·옵셔널 체이닝 조합 |
| ex12 | **실전**: BMI 계산기·성적 등급·윤년 월별 일수·권한 체크 |
| ex13 | for·while·do-while·break/continue·레이블·for-of·for-in |
| ex14 | 배열 고차 함수 15종 + 메서드 체이닝 + 비동기 처리 패턴 |
| ex15 | **실전**: 장바구니 합계·재고 확인·카테고리 집계·필터+정렬 |
| ex16 | 함수 선언식·표현식·화살표·IIFE·클로저·제너레이터·async |
| ex17 | 기본값·나머지·스프레드·구조분해·클로저·은행 계좌·커링 |
| ex18 | **실전**: StringUtils·ArrayUtils·debounce·throttle·memoize |

---

## 💡 학습 팁

- **교재와 함께** 보면 각 코드의 맥락과 설명을 함께 확인할 수 있습니다
- **수정해보기**: 값을 바꿔가며 실행하면 학습 효과가 높아집니다
- **오류 내기**: 일부러 잘못된 코드를 작성해보고 오류 메시지를 익히세요
- **console.table()**: 객체 배열은 table()로 보면 훨씬 읽기 편합니다

---

HTML5 + CSS3 + JavaScript 입문 & 실무 — 제6장 소스코드
