/* js/slider.js — 히어로 타이핑 애니메이션 + 프로젝트 렌더링 */

// ── 타이핑 애니메이션 ──
(function initTyping() {
const el    = document.querySelector('.typing-text');
if (!el) return;
const roles = ['프론트엔드 개발자', 'UI/UX 디자이너', 'JavaScript 열정가', 'HTML·CSS 아티스트'];
let   ri = 0, ci = 0, isDeleting = false;

function type() {
const current = roles[ri];
el.textContent = isDeleting ? current.slice(0, ci - 1) : current.slice(0, ci + 1);
isDeleting ? ci-- : ci++;

let delay = isDeleting ? 60 : 120;
if (!isDeleting && ci === current.length) {
delay = 2000; isDeleting = true;
} else if (isDeleting && ci === 0) {
isDeleting = false; ri = (ri + 1) % roles.length; delay = 400;
}
setTimeout(type, delay);
}
type();
})();

// ── 프로젝트 데이터 & 렌더링 ──
const PROJECTS = [
{
id: 1, type: 'personal',
title: '할일 관리 앱',
desc:  'CRUD·localStorage·Drag&Drop을 구현한 SPA 할일 관리 앱.',
image: 'images/projects/todo.webp',
tags:  ['HTML5', 'CSS3', 'JavaScript', 'localStorage'],
github:'https://github.com/honggildong/todo-app',
live:  'https://honggildong.github.io/todo-app/',
},
{
id: 2, type: 'team',
title: '쇼핑몰 프론트엔드',
desc:  '팀 프로젝트 — 반응형 쇼핑몰 UI. 장바구니·검색·필터 기능 구현.',
image: 'images/projects/shop.webp',
tags:  ['HTML5', 'CSS3', 'JavaScript', 'Fetch API'],
github:'https://github.com/team/shop',
live:  'https://team.github.io/shop/',
},
{
id: 3, type: 'personal',
title: '날씨 대시보드',
desc:  'OpenWeatherMap API 연동 실시간 날씨 앱. 위치 기반·즐겨찾기 저장.',
image: 'images/projects/weather.webp',
tags:  ['JavaScript', 'Fetch API', 'CSS Grid', 'LocalStorage'],
github:'https://github.com/honggildong/weather',
live:  'https://honggildong.github.io/weather/',
},
];

function renderProjects(filter = 'all') {
const grid = document.getElementById('projects-grid');
if (!grid) return;

const filtered = filter === 'all'
? PROJECTS
: PROJECTS.filter(p => p.type === filter);

grid.innerHTML = filtered.map((p, i) => `
<article class="project-card reveal"
style="animation-delay: ${i * 0.1}s"
aria-label="${p.title} 프로젝트">
<img class="project-card__img"
src="${p.image}" alt="${p.title} 스크린샷"
loading="lazy" width="400" height="225">
<div class="project-card__body">
<h3>${p.title}</h3>
<p>${p.desc}</p>
<div class="project-card__tags">
${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
</div>
<div class="project-card__links">
<a href="${p.github}" target="_blank" rel="noopener"
class="btn btn-outline btn-sm"
aria-label="${p.title} GitHub 저장소 (새 탭)">
<i class="fa-brands fa-github" aria-hidden="true"></i> GitHub
</a>
<a href="${p.live}" target="_blank" rel="noopener"
class="btn btn-primary btn-sm"
aria-label="${p.title} 라이브 데모 (새 탭)">
<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live
</a>
</div>
</div>
</article>
`).join('');

// 새로 렌더링된 요소에 스크롤 애니메이션 재연결
observeReveal();
}

// 필터 탭 이벤트
document.querySelectorAll('.filter-btn').forEach(btn => {
btn.addEventListener('click', () => {
document.querySelectorAll('.filter-btn').forEach(b => {
b.classList.remove('active');
b.setAttribute('aria-selected', 'false');
});
btn.classList.add('active');
btn.setAttribute('aria-selected', 'true');
renderProjects(btn.dataset.filter);
});
});

// Skills 데이터 & 렌더링
const SKILLS = [
{ name:'HTML5',      icon:'fa-brands fa-html5',    level:90,  color:'#e44d26' },
{ name:'CSS3',       icon:'fa-brands fa-css3-alt', level:88,  color:'#264de4' },
{ name:'JavaScript', icon:'fa-brands fa-js',       level:82,  color:'#f7df1e' },
{ name:'React',      icon:'fa-brands fa-react',    level:75,  color:'#61dafb' },
{ name:'Git',        icon:'fa-brands fa-git-alt',  level:85,  color:'#f05032' },
{ name:'Node.js',    icon:'fa-brands fa-node-js',  level:62,  color:'#339933' },
];

function renderSkills() {
const grid = document.querySelector('.skills__grid');
if (!grid) return;
grid.innerHTML = SKILLS.map(s => `
<div class="skill-card reveal">
<i class="${s.icon} skill-card__icon" style="color:${s.color}" aria-hidden="true"></i>
<div class="skill-card__name">${s.name}</div>
<div class="skill-bar" role="progressbar"
aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100"
aria-label="${s.name} 숙련도 ${s.level}%">
<div class="skill-bar__fill" data-level="${s.level}"></div>
</div>
<small>${s.level}%</small>
</div>
`).join('');
}

renderSkills();
renderProjects('all');