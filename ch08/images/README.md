# images/ 폴더

이 폴더에 포트폴리오에 사용할 이미지를 저장합니다.

## 필요한 파일

| 파일명 | 크기 | 용도 |
|--------|------|------|
| `profile.webp` | 400×400px | 프로필 사진 (About 섹션) |
| `hero-bg.webp` | 1920×1080px | 히어로 배경 이미지 |
| `og-cover.jpg` | 1200×630px | 오픈그래프 소셜 미리보기 |
| `projects/todo.webp` | 800×450px | 할일 관리 앱 스크린샷 |
| `projects/shop.webp` | 800×450px | 쇼핑몰 프론트엔드 스크린샷 |
| `projects/weather.webp` | 800×450px | 날씨 대시보드 스크린샷 |

## 이미지 최적화 방법

```bash
# WebP 변환 (cwebp 설치 후)
cwebp -q 80 profile.jpg -o profile.webp
cwebp -q 80 hero-bg.jpg -o hero-bg.webp

# 일괄 변환
for f in *.jpg; do cwebp -q 80 "$f" -o "${f%.jpg}.webp"; done
```

## 무료 이미지 리소스

- 프로필 사진: 본인 사진 권장
- 배경: [Unsplash](https://unsplash.com) · [Pexels](https://pexels.com)
- 프로젝트 스크린샷: 실제 구현 후 캡처 권장
