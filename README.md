# 반응형 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트입니다.
사용자 이벤트가 상태를 바꾸고, 상태에 따라 화면이 갱신되는 흐름(이벤트 → 상태 변경 → 렌더링)을 직접 구현하는 데 집중했습니다.

## 배포 URL

https://aaaplay00001-beep.github.io/mission03_portfolio/

## 스크린샷

### 데스크톱
![데스크톱 화면](images/screenshot-desktop.png)

### 모바일
![모바일 화면](images/screenshot-mobile.jpg)

### 다크 모드
![다크 모드 화면](images/screenshot-dark.png)

## 사용 기술

- HTML5 (시맨틱 태그: header, nav, main, section, article, footer)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, animation)
- JavaScript ES6+ (화살표 함수, 구조분해 할당, 템플릿 리터럴, map/filter/forEach, async/await)
- GitHub REST API
- GitHub Pages (배포)

외부 라이브러리(React, jQuery, Bootstrap, Tailwind 등)는 사용하지 않았습니다.

## 주요 기능

- **반응형 레이아웃**: 모바일 퍼스트로 작성, 768px(태블릿)과 1024px(데스크톱) 브레이크포인트 적용
- **햄버거 메뉴**: 모바일에서 버튼 클릭 시 메뉴 열기/닫기 (`classList.toggle`)
- **부드러운 스크롤**: 메뉴 클릭 시 해당 섹션으로 부드럽게 이동
- **스크롤 탑 버튼**: 일정 스크롤 이상에서 나타나고, 클릭 시 맨 위로 이동
- **네비게이션 스타일 변경**: 일정 스크롤 이상에서 배경색 변경
- **다크 모드**: 토글 버튼으로 전환, 설정은 로컬스토리지에 저장되어 새로고침 후에도 유지
- **스크롤 애니메이션**: Intersection Observer로 섹션이 보일 때 나타나는 효과
- **폼 유효성 검사**: 필수값 검증, 이메일 형식 검증, 입력창 아래 에러 메시지 표시, 제출 시 성공 메시지
- **GitHub API 연동**: 내 저장소 목록을 가져와 카드로 렌더링 (로딩 / 성공 / 에러 / 빈 상태 처리)

## 기준값 설정

| 항목 | 기준값 |
|---|---|
| 스크롤 탑 버튼 표시 | 스크롤 300px 이상 |
| 네비게이션 배경색 변경 | 스크롤 60px 이상 |
| Intersection Observer threshold | 0.2 (요소가 20% 보일 때 실행) |

## 상태 → 렌더링 흐름

| 기능 | 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 클릭 | `theme` 값이 light ↔ dark로 변경 | `data-theme` 속성 변경으로 전체 색상 전환 |
| GitHub API | 페이지 로드 / 다시 시도 클릭 | `projectState`가 loading → success / error / empty로 변경 | `renderProjects()`가 상태에 맞는 UI 렌더링 |
| 폼 검사 | 입력(input) / 제출(submit) | 각 필드의 유효 여부 판단 | 에러 메시지 표시 및 숨김, 입력창 테두리 변경 |

## 폴더 구조

```
portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
```

## 실행 방법

1. 저장소를 클론하거나 다운로드합니다.
2. VS Code에서 폴더를 열고 Live Server 확장으로 `index.html`을 실행합니다.

## GitHub API 주의사항

인증 없이 호출하면 시간당 60회 제한이 있습니다. 제한(403)에 걸리면 Projects 섹션에 에러 상태 UI가 표시됩니다.