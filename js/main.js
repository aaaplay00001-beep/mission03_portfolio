// ===== 전역 상태 (STATE): 화면을 결정하는 데이터를 한 곳에서 관리 =====
const STATE = {
  theme: localStorage.getItem('theme') || 'light', // 'light' | 'dark'
  projectState: 'loading', // 'loading' | 'success' | 'error' | 'empty'
  repos: [],               // 화면에 보여줄 저장소 목록
};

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

  if (scrollY > SCROLL_TOP_SHOW) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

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

// 상태(STATE.theme)를 화면에 반영하는 함수 (렌더링)
const applyTheme = () => {
  document.documentElement.setAttribute('data-theme', STATE.theme);
  themeToggle.textContent = STATE.theme === 'dark' ? '☀️' : '🌙';
};

// 페이지가 열릴 때 저장된 값으로 화면 복원
applyTheme();

// 클릭: 상태 변경 → 저장 → 화면 업데이트
themeToggle.addEventListener('click', () => {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', STATE.theme);
  applyTheme();
});

// ===== 6. 폼 유효성 검사 =====
const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formSuccess = document.querySelector('.form-success');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 검사만 하는 함수: 에러가 없으면 빈 문자열('')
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

// 화면만 바꾸는 함수 (렌더링)
const showError = (input, message) => {
  const errorEl = input.parentElement.querySelector('.error-message');
  errorEl.textContent = message;

  if (message) {
    input.classList.add('invalid');
  } else {
    input.classList.remove('invalid');
  }
};

const validateField = (input) => {
  const message = getError(input);
  showError(input, message);
  return message === '';
};

const fields = [nameInput, emailInput, messageInput];

fields.forEach((field) => {
  field.addEventListener('input', () => {
    validateField(field);
    formSuccess.textContent = '';
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const results = fields.map((field) => validateField(field));
  const isValid = results.every((result) => result);

  if (isValid) {
    formSuccess.textContent = '메시지가 성공적으로 전송되었습니다!';
    form.reset();
  } else {
    formSuccess.textContent = '';
  }
});

// ===== 7. GitHub API 연동 =====
const GITHUB_USERNAME = 'aaaplay00001-beep';
const projectList = document.querySelector('#project-list');

// 상태(STATE.projectState)에 따라 화면을 그리는 함수 (렌더링)
const renderProjects = () => {
  if (STATE.projectState === 'loading') {
    projectList.innerHTML = `
      <div class="state-box">
        <div class="spinner"></div>
        <p>로딩 중...</p>
      </div>
    `;
  } else if (STATE.projectState === 'error') {
    projectList.innerHTML = `
      <div class="state-box">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" class="btn" id="retry-btn">다시 시도</button>
      </div>
    `;
    document.querySelector('#retry-btn').addEventListener('click', loadProjects);
  } else if (STATE.projectState === 'empty') {
    projectList.innerHTML = `
      <div class="state-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
  } else if (STATE.projectState === 'success') {
    projectList.innerHTML = STATE.repos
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
  STATE.projectState = 'loading';
  renderProjects();

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`
    );

    // fetch는 403, 404도 "성공"으로 보므로 직접 에러를 던진다
    if (!response.ok) {
      throw new Error(`요청 실패: ${response.status}`);
    }

    const data = await response.json();

    // filter: 복사(fork)한 저장소는 제외하고 내가 만든 저장소만 표시
    STATE.repos = data.filter((repo) => !repo.fork);
    STATE.projectState = STATE.repos.length === 0 ? 'empty' : 'success';
  } catch (error) {
    console.error(error);
    STATE.projectState = 'error';
  }

  renderProjects();
}

loadProjects();

// ===== 8. 스크롤 애니메이션 (Intersection Observer) =====
const OBSERVER_THRESHOLD = 0.2; // 요소가 20% 보이면 실행 (README에 적기)

const fadeTargets = document.querySelectorAll('.section');

fadeTargets.forEach((target) => {
  target.classList.add('fade-in');
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: OBSERVER_THRESHOLD }
);

fadeTargets.forEach((target) => {
  observer.observe(target);
});
