# Selenium으로 포트폴리오 기본 UI 테스트 (Python)
# 설치: pip install selenium webdriver-manager

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
import time

# ChromeDriver 자동 설치 및 실행
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))
driver.set_window_size(1280, 800)
wait = WebDriverWait(driver, 10)

try:
# 1. 페이지 로딩 테스트
driver.get('https://honggildong.github.io/portfolio/')
assert '홍길동' in driver.title, '제목에 홍길동이 없음'
print('✅ 페이지 로딩 성공')

# 2. 내비게이션 링크 테스트
nav_links = driver.find_elements(By.CSS_SELECTOR, '.header__nav a')
assert len(nav_links) == 4, f'내비 링크 수 오류: {len(nav_links)}'
print('✅ 내비게이션 링크 4개 확인')

# 3. 프로젝트 카드 테스트
cards = wait.until(EC.presence_of_all_elements_located(
(By.CSS_SELECTOR, '.project-card')
))
assert len(cards) >= 1, '프로젝트 카드 없음'
print(f'✅ 프로젝트 카드 {len(cards)}개 확인')

# 4. 다크 모드 토글 테스트
theme_btn = driver.find_element(By.ID, 'themeToggle')
theme_btn.click()
time.sleep(0.5)
theme = driver.find_element(By.TAG_NAME, 'html').get_attribute('data-theme')
assert theme == 'dark', f'다크 모드 미전환: {theme}'
print('✅ 다크 모드 전환 확인')

# 5. 폼 유효성 검사 테스트
submit = driver.find_element(By.ID, 'cf-submit')
submit.click()  # 빈 폼 제출 시도
time.sleep(0.3)
error = driver.find_elements(By.CSS_SELECTOR, '.form-error:not([hidden])')
assert len(error) > 0, '폼 오류 메시지 없음'
print('✅ 폼 유효성 검사 작동 확인')

# 6. 반응형 테스트 (모바일 크기)
driver.set_window_size(375, 812)
time.sleep(0.3)
hamburger = driver.find_element(By.ID, 'hamburger')
assert hamburger.is_displayed(), '햄버거 버튼이 보이지 않음 (모바일)'
print('✅ 모바일 햄버거 버튼 확인')

print('\n🎉 모든 테스트 통과!')

except AssertionError as e:
print(f'❌ 테스트 실패: {e}')
finally:
driver.quit()