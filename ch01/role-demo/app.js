// app.js --- 동작(Behavior): JavaScript

const title = document.getElementById('main-title'); // DOM 요소 선택
const btn = document.getElementById('btn');
const colors = ['#e74c3c', '#2980b9', '#27ae60', '#8e44ad'];
let idx = 0;

// 버튼 클릭 이벤트 등록
btn.addEventListener('click', function () {
  title.style.color = colors[idx % colors.length]; // 색상 변경
  idx++;
});
