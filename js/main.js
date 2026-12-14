// ===== 1. 요소 선택 =====
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const scrollTopBtn = document.querySelector('.scroll-top');

// ===== 2. 햄버거 메뉴 토글 =====
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// 메뉴 항목을 누르면 메뉴 닫기 (모바일에서 편해요)
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// ===== 3. 스크롤 이벤트 =====
const SCROLL_TOP_SHOW = 300; // 스크롤 탑 버튼 나타나는 기준값(px)
const NAV_CHANGE = 60;       // 네비게이션 배경 바뀌는 기준값(px)

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // 스크롤 탑 버튼: 300px 넘으면 show 클래스 추가, 아니면 제거
  if (scrollY > SCROLL_TOP_SHOW) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

  // 네비게이션: 60px 넘으면 scrolled 클래스 추가, 아니면 제거
  if (scrollY > NAV_CHANGE) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ===== 4. 스크롤 탑 버튼 클릭 =====
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 5. 다크 모드 =====
const themeToggle = document.querySelector('.theme-toggle');

// 상태: 현재 테마 ('light' 또는 'dark')
// 저장된 값이 있으면 그걸 쓰고, 없으면 'light'
let theme = localStorage.getItem('theme') || 'light';

// 상태를 화면에 반영하는 함수 (렌더링)
const applyTheme = () => {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

// 처음 페이지가 열릴 때 한 번 실행
applyTheme();

// 버튼 클릭: 상태 변경 → 저장 → 화면 업데이트
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  applyTheme();
});

// ===== 6. 폼 유효성 검사 =====
const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formSuccess = document.querySelector('.form-success');

// 이메일 형식 검사용 규칙 (정규식)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 입력창 하나를 검사해서 에러 문구를 돌려주는 함수
// 에러가 없으면 빈 문자열('')을 돌려줘요
const getError = (input) => {
  const value = input.value.trim();

  if (value === '') {
    return '필수 입력 항목입니다.';
  }
  if (input.id === 'email' && !EMAIL_REGEX.test(value)) {
    return '올바른 이메일 형식이 아닙니다.';
  }
  return '';
};

// 에러 상태를 화면에 반영하는 함수 (렌더링)
const showError = (input, message) => {
  const errorEl = input.parentElement.querySelector('.error-message');
  errorEl.textContent = message;

  if (message) {
    input.classList.add('invalid');
  } else {
    input.classList.remove('invalid');
  }
};

// 입력창 하나를 검사하고 화면까지 갱신. 유효하면 true
const validateField = (input) => {
  const message = getError(input);
  showError(input, message);
  return message === '';
};

const fields = [nameInput, emailInput, messageInput];

// 입력할 때마다 실시간 검사 (input 이벤트)
fields.forEach((field) => {
  field.addEventListener('input', () => {
    validateField(field);
    formSuccess.textContent = '';
  });
});

// 제출 (submit 이벤트)
form.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침 방지

  // 모든 칸을 검사 (map으로 결과 배열을 만들고, every로 전부 true인지 확인)
  const results = fields.map((field) => validateField(field));
  const isValid = results.every((result) => result);

  if (isValid) {
    formSuccess.textContent = '메시지가 성공적으로 전송되었습니다!';
    form.reset(); // 입력창 비우기
  } else {
    formSuccess.textContent = '';
  }
});

// ===== 7. GitHub API 연동 =====
const GITHUB_USERNAME = 'aaaplay00001-beep';
const projectList = document.querySelector('#project-list');

// 상태: 'loading' | 'success' | 'error' | 'empty'
let projectState = 'loading';
let repos = [];

// 상태에 따라 화면을 그리는 함수 (렌더링)
const renderProjects = () => {
  if (projectState === 'loading') {
    projectList.innerHTML = `
      <div class="state-box">
        <div class="spinner"></div>
        <p>로딩 중...</p>
      </div>
    `;
  } else if (projectState === 'error') {
    projectList.innerHTML = `
      <div class="state-box">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" class="btn" id="retry-btn">다시 시도</button>
      </div>
    `;
    document.querySelector('#retry-btn').addEventListener('click', loadProjects);
  } else if (projectState === 'empty') {
    projectList.innerHTML = `
      <div class="state-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
  } else if (projectState === 'success') {
    projectList.innerHTML = repos
      .map((repo) => {
        const { name, description, language, stargazers_count, html_url } = repo;
        return `
          <article class="card">
            <h3>${name}</h3>
            <p>${description || '설명이 없습니다.'}</p>
            <div class="card-meta">
              <span>${language || '-'}</span>
              <span>★ ${stargazers_count}</span>
            </div>
            <a class="card-link" href="${html_url}" target="_blank" rel="noopener">GitHub에서 보기 →</a>
          </article>
        `;
      })
      .join('');
  }
};

// 데이터를 가져오는 함수 (이벤트 → 상태 변경 → 렌더링)
async function loadProjects() {
  projectState = 'loading';
  renderProjects();

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`
    );

    // 403(레이트 리밋), 404(없는 아이디) 등은 fetch가 에러로 안 보므로 직접 던져요
    if (!response.ok) {
      throw new Error(`요청 실패: ${response.status}`);
    }

    const data = await response.json();
    repos = data;
    projectState = repos.length === 0 ? 'empty' : 'success';
  } catch (error) {
    console.error(error);
    projectState = 'error';
  }

  renderProjects();
}

// 페이지가 열리면 바로 실행
loadProjects();

// ===== 8. 스크롤 애니메이션 (Intersection Observer) =====
const OBSERVER_THRESHOLD = 0.2; // 요소가 20% 보이면 실행 (README에 적기)

const fadeTargets = document.querySelectorAll('.section');

// 애니메이션 대상에 fade-in 클래스를 붙여 처음엔 숨겨둠
fadeTargets.forEach((target) => {
  target.classList.add('fade-in');
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // 한 번 나타나면 감시 종료
      }
    });
  },
  { threshold: OBSERVER_THRESHOLD }
);

fadeTargets.forEach((target) => {
  observer.observe(target);
});