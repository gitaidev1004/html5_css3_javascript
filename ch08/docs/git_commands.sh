#!/bin/bash
# 8.6~8.7 Git & GitHub Pages 명령어 모음

# ── Git 설치 ──

# Windows: https://git-scm.com/download/win 에서 설치
# macOS (Homebrew): brew install git
# Ubuntu/Debian:    sudo apt install git

# 설치 확인
git --version
# git version 2.44.0

# ── 최초 글로벌 설정 (컴퓨터당 1회) ──
git config --global user.name  "홍길동"
git config --global user.email "hong@example.com"
git config --global core.editor "code --wait"  # VS Code를 기본 편집기로
git config --global init.defaultBranch main     # 기본 브랜치를 main으로
git config --global core.autocrlf input          # macOS/Linux 줄바꿈 설정

# 설정 확인
git config --list

# ── 로컬 저장소 초기화 ──
cd portfolio          # 프로젝트 폴더로 이동
git init              # .git 폴더 생성 (저장소 초기화)

# ── .gitignore 파일 생성 (버전 관리에서 제외할 파일) ──
cat > .gitignore << 'EOF'
# macOS
.DS_Store

# Windows
Thumbs.db

# 에디터
.vscode/
.idea/

# 의존성
node_modules/
npm-debug.log

# 환경 변수 (API 키 등 — 절대 커밋 금지!)
.env
.env.local
EOF

# ── 첫 커밋 ──
git add .                          # 모든 파일 스테이징
git commit -m "초기 커밋: 포트폴리오 기본 구조"

# ── GitHub에서 저장소 생성 ──
# 1. github.com 로그인 → New repository 클릭
# 2. Repository name: portfolio (또는 username.github.io)
#    ※ GitHub Pages 사용 시 반드시 username.github.io 형식 권장
# 3. Public 선택 (Pages 무료 사용 조건)
# 4. README·.gitignore·License는 선택 안 함 (로컬에서 관리)
# 5. Create repository 클릭

# ── GitHub Personal Access Token 발급 ──
# 1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
# 2. Generate new token → 이름 입력, 만료일 설정
# 3. 권한 체크: repo (전체), workflow
# 4. Generate token → 토큰 복사 (한 번만 표시됨!)

# ── 원격 저장소 연결 ──
git remote add origin https://github.com/honggildong/portfolio.git

# ── 토큰 인증 방법 1: URL에 토큰 포함 (개인 PC 전용) ──
git remote set-url origin https://TOKEN@github.com/honggildong/portfolio.git

# ── 토큰 인증 방법 2: git credential 저장 ──
git config --global credential.helper store  # ~/.git-credentials에 저장
# 다음 push 시 이메일과 토큰 입력 → 이후 자동 저장

# ── 토큰 인증 방법 3: GitHub CLI (권장) ──
# brew install gh  또는  winget install GitHub.cli
gh auth login  # 안내에 따라 토큰 입력 또는 브라우저 인증

# ── SSH 키 인증 (가장 안전한 방법) ──
ssh-keygen -t ed25519 -C "hong@example.com"  # SSH 키 생성
cat ~/.ssh/id_ed25519.pub                     # 공개키 출력
# GitHub → Settings → SSH and GPG keys → New SSH key → 공개키 붙여넣기
git remote set-url origin git@github.com:honggildong/portfolio.git

# ── 첫 push ──
git push -u origin main   # -u: 이후 git push만으로 가능

# ── 일반적인 Git 작업 흐름 ──

# 상태 확인
git status                 # 변경 파일 목록
git diff                   # 변경 내용 diff
git log --oneline          # 커밋 이력

# 변경 사항 스테이징
git add index.html         # 특정 파일
git add css/               # 폴더 전체
git add .                  # 모든 변경 파일

# 커밋 (메시지 작성 규칙: type(scope): subject)
# type: feat|fix|style|refactor|docs|chore|test
git commit -m "feat(nav): 햄버거 메뉴 애니메이션 추가"
git commit -m "fix(form): 이메일 유효성 검사 오류 수정"
git commit -m "style(hero): 히어로 섹션 반응형 개선"
git commit -m "docs: README 프로젝트 설명 추가"

# 원격 저장소에 푸시
git push

# ── 브랜치 작업 ──
git checkout -b feature/dark-mode  # 새 브랜치 생성·전환
# ... 작업 ...
git add . && git commit -m "feat: 다크 모드 구현"
git checkout main                  # main으로 돌아오기
git merge feature/dark-mode        # 브랜치 병합
git branch -d feature/dark-mode    # 브랜치 삭제
git push                           # 변경사항 푸시

# ── 되돌리기 ──
git restore index.html    # 스테이징 전 파일 변경 취소
git restore --staged .    # 스테이징 취소 (파일 변경은 유지)
git revert HEAD           # 마지막 커밋을 되돌리는 새 커밋 생성 (이력 보존)
git reset --soft HEAD~1   # 마지막 커밋 취소 (스테이징 유지)

# ── GitHub Pages 배포 방법 1: 저장소 설정에서 직접 설정 ──
# 1. GitHub 저장소 → Settings → Pages
# 2. Source: Deploy from a branch 선택
# 3. Branch: main, /(root) 선택 → Save
# 4. 약 1~3분 후 https://username.github.io/portfolio/ 에서 확인

# ── GitHub Pages 배포 방법 2: gh-pages 브랜치 사용 ──
# (빌드 도구 사용 시 — Vite·Webpack 등의 빌드 결과물 배포)

# gh-pages 패키지 사용
npm install --save-dev gh-pages

# package.json에 추가:
# "homepage": "https://username.github.io/portfolio",
# "scripts": {
#   "predeploy": "npm run build",
#   "deploy": "gh-pages -d dist"
# }

npm run deploy
# dist/ 폴더를 gh-pages 브랜치에 자동 푸시

# ── GitHub Actions로 자동 배포 CI/CD ──
# .github/workflows/deploy.yml 파일 생성

# name: Deploy to GitHub Pages
# on:
#   push:
#     branches: [ main ]
# jobs:
#   deploy:
#     runs-on: ubuntu-latest
#     steps:
#       - uses: actions/checkout@v3
#       - name: Deploy
#         uses: peaceiris/actions-gh-pages@v3
#         with:
#           github_token: ${{ secrets.GITHUB_TOKEN }}
#           publish_dir:  ./

# ── 커스텀 도메인 설정 (선택) ──
# 1. 도메인 구매 (Namecheap·가비아 등)
# 2. 도메인 DNS 설정: CNAME → username.github.io
# 3. GitHub Pages 설정 → Custom domain 입력
# 4. Enforce HTTPS 체크
# 5. 저장소 루트에 CNAME 파일 생성 (내용: yourdomain.com)