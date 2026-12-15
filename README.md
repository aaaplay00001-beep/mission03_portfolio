# 반응형 포트폴리오 웹사이트

코디세이(Codyssey) AI 올인원 과정에서 학습한 내용을 바탕으로,
외부 라이브러리 없이 순수 HTML, CSS, JavaScript(Vanilla JS)만으로 처음부터 설계하고 구현한 반응형 포트폴리오입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트"의 기본 동작 원리를 직접 코드로 구현하고,
배포 과정에서 겪은 문제와 해결 과정을 기록하는 데 집중했습니다.

## 바로가기

| 항목 | 주소 |
|---|---|
| 배포 사이트 | https://aaaplay00001-beep.github.io/mission03_portfolio/ |
| GitHub 저장소 | https://github.com/aaaplay00001-beep/mission03_portfolio |

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.jpg) | ![다크 모드 화면](images/screenshot-dark.png) |

## 미션 요구사항 체크리스트

### (1) 필수 구현 항목

| 요구사항 | 상태 | 구현 위치 및 설명 |
|---|---|---|
| Hero, About, Skills, Projects, Contact, Footer 구성 | 완료 | `index.html` |
| 시맨틱 HTML 태그 활용 | 완료 | header, nav, main, section, article, footer |
| CSS 변수 및 다크 모드 테마 (`[data-theme="dark"]`) | 완료 | `css/style.css` (`:root`, 다크 변수 재정의) |
| Flexbox 기반 내비게이션 바 | 완료 | `css/style.css` (`.nav`) |
| CSS
