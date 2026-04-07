/* js/form.js — 문의 폼 + localStorage 회원가입/로그인 */

// ── 문의 폼 검증 ──
(function initContactForm() {
const form   = document.getElementById('contactForm');
if (!form) return;
const submit = document.getElementById('cf-submit');
const successEl = document.getElementById('cf-success');

function showError(inputId, msg) {
const inp = document.getElementById(inputId);
const err = document.getElementById(inputId.replace('cf-', 'cf-') + '-err')
|| form.querySelector(`#${inputId} ~ .form-error`);
inp?.classList.toggle('is-invalid', !!msg);
if (err) { err.textContent = msg; err.hidden = !msg; }
}

function validate() {
let ok = true;
const name    = document.getElementById('cf-name');
const email   = document.getElementById('cf-email');
const message = document.getElementById('cf-message');

if (!name.value.trim()) {
showError('cf-name', '이름을 입력하세요.'); ok = false;
} else { showError('cf-name', ''); }

if (!email.validity.valid) {
showError('cf-email', '올바른 이메일 주소를 입력하세요.'); ok = false;
} else { showError('cf-email', ''); }

if (message.value.trim().length < 10) {
showError('cf-message', '메시지를 10자 이상 입력하세요.'); ok = false;
} else { showError('cf-message', ''); }

return ok;
}

form.addEventListener('submit', async e => {
e.preventDefault();
if (!validate()) { form.querySelector('.is-invalid')?.focus(); return; }

submit.disabled = true;
submit.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> 전송 중...';

// 1~1.5초 시뮬레이션
await new Promise(r => setTimeout(r, 1000 + Math.random() * 500));

// localStorage에 문의 기록 저장
const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
contacts.push({
name:    document.getElementById('cf-name').value,
email:   document.getElementById('cf-email').value,
message: document.getElementById('cf-message').value,
sentAt:  new Date().toISOString()
});
localStorage.setItem('contacts', JSON.stringify(contacts));

form.reset();
submit.disabled = false;
submit.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> 메시지 전송';
successEl.textContent = '✅ 메시지가 전송되었습니다! 빠른 시일 내에 답변 드리겠습니다.';
successEl.hidden = false;
setTimeout(() => { successEl.hidden = true; }, 5000);
});
})();

// ── localStorage 회원가입 ──
function registerUser(name, email, password) {
const users = JSON.parse(localStorage.getItem('users') || '[]');
if (users.find(u => u.email === email)) {
return { ok: false, message: '이미 사용 중인 이메일입니다.' };
}
// 실제 서비스에선 서버에서 bcrypt 해싱 필수. 여기서는 학습용 간단 인코딩.
const hashed = btoa(password + ':salt_learn_only');
users.push({ name, email, password: hashed, createdAt: new Date().toISOString() });
localStorage.setItem('users', JSON.stringify(users));
return { ok: true, message: '회원가입이 완료되었습니다.' };
}

// ── localStorage 로그인 ──
function loginUser(email, password) {
const users  = JSON.parse(localStorage.getItem('users') || '[]');
const hashed = btoa(password + ':salt_learn_only');
const user   = users.find(u => u.email === email && u.password === hashed);
if (!user) return { ok: false, message: '이메일 또는 비밀번호가 올바르지 않습니다.' };

// 세션 저장 (sessionStorage: 탭 닫으면 자동 삭제)
sessionStorage.setItem('currentUser', JSON.stringify({
name:  user.name,
email: user.email,
loginAt: new Date().toISOString()
}));
return { ok: true, user: { name: user.name, email: user.email } };
}

// ── 로그아웃 ──
function logoutUser() {
sessionStorage.removeItem('currentUser');
updateAuthUI();
}

// ── 로그인 상태 UI 업데이트 ──
function updateAuthUI() {
const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
const authArea = document.getElementById('auth-area');
if (!authArea) return;
authArea.innerHTML = currentUser
? `<span>👋 ${currentUser.name}님</span>
<button onclick="logoutUser()" class="btn btn-sm">로그아웃</button>`
: `<a href="login.html"    class="btn btn-sm btn-outline">로그인</a>
<a href="register.html" class="btn btn-sm btn-primary">회원가입</a>`;
}
updateAuthUI();