function loadUser() {
  try {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (err) {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(USER_KEY);
  window.location.href = "login.html";
}

function checkAccess() {
  const bodyClass = document.body.className;
  const user = loadUser();

  if (bodyClass === "login-page") {
    if (user) {
      window.location.href = user.home;
    }
    return null;
  }

  if (!user) {
    window.location.href = "login.html";
    return null;
  }

  if (bodyClass === "teacher-page" && user.role !== "teacher") {
    window.location.href = "index.html";
    return null;
  }

  return user;
}

function showUserNav(user) {
  if (!user) {
    return;
  }

  const userBox = document.getElementById("userBox");
  const mobileBox = document.getElementById("mobileUserBox");
  const isTeacherPreview = user.role === "teacher" && document.body.className === "student-page";

  let badge = `<span class="role-tag">${user.role === "teacher" ? "Teacher" : "Student"}</span>`;
  if (isTeacherPreview) {
    badge = `<a class="btn btn-orange btn-small" href="teacher-portal.html">Teacher Portal</a>`;
  }

  const html = `${badge}<button type="button" class="btn btn-white btn-small logout-btn">Sign Out</button>`;

  if (userBox) {
    userBox.innerHTML = html;
  }
  if (mobileBox) {
    mobileBox.innerHTML = `<div class="row-between">${html}</div>`;
  }

  const buttons = document.querySelectorAll(".logout-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", logout);
  }
}

function setupMenu() {
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");
  if (!menuBtn || !navMenu) {
    return;
  }

  menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("open");
  });
}

function setupTabs(selector) {
  const buttons = document.querySelectorAll(selector);
  const panels = document.querySelectorAll(".tab-content");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      for (let j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove("active-tab");
      }
      for (let k = 0; k < panels.length; k++) {
        panels[k].classList.remove("show");
      }

      buttons[i].classList.add("active-tab");
      const targetId = buttons[i].getAttribute("data-target");
      document.getElementById(targetId).classList.add("show");
    });
  }
}

function setupFaq() {
  const faqBtns = document.querySelectorAll(".faq-btn");
  for (let i = 0; i < faqBtns.length; i++) {
    faqBtns[i].addEventListener("click", function () {
      faqBtns[i].parentElement.classList.toggle("open");
    });
  }
}

function openPopup(popupId) {
  document.getElementById(popupId).classList.add("open");
}

function closePopup(popupId) {
  document.getElementById(popupId).classList.remove("open");
}

function setupPopupClose(popupId, closeBtnId) {
  const popup = document.getElementById(popupId);
  const closeBtn = document.getElementById(closeBtnId);

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      closePopup(popupId);
    });
  }

  if (popup) {
    popup.addEventListener("click", function (event) {
      if (event.target === popup) {
        closePopup(popupId);
      }
    });
  }
}

function setupLogin() {
  const form = document.getElementById("loginForm");
  if (!form) {
    return;
  }

  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const loginMsg = document.getElementById("loginMsg");

  document.getElementById("fillStudent").addEventListener("click", function () {
    usernameInput.value = "student";
    passwordInput.value = "student123";
    loginMsg.innerHTML = "";
  });

  document.getElementById("fillTeacher").addEventListener("click", function () {
    usernameInput.value = "teacher";
    passwordInput.value = "teacher123";
    loginMsg.innerHTML = "";
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const userVal = usernameInput.value.trim().toLowerCase();
    const passVal = passwordInput.value;

    if (userVal === "" || passVal === "") {
      loginMsg.innerHTML = `<div class="msg-box msg-error">Please enter both username and password.</div>`;
      return;
    }

    let matched = null;
    for (let i = 0; i < DEMO_USERS.length; i++) {
      if (DEMO_USERS[i].username === userVal && DEMO_USERS[i].password === passVal) {
        matched = DEMO_USERS[i];
      }
    }

    if (!matched) {
      loginMsg.innerHTML = `<div class="msg-box msg-error">Wrong username or password. Try student / student123 or teacher / teacher123.</div>`;
      return;
    }

    saveUser(matched);
    window.location.href = matched.home;
  });
}

function showHomeProgress() {
  const card = document.getElementById("homeProgress");
  const heroHours = document.getElementById("heroHours");
  const data = loadData();
  const prog = getProgress(data);

  if (heroHours) {
    heroHours.textContent = `${prog.goal} hrs`;
  }

  if (!card) {
    return;
  }

  const statusText = prog.done ? "Target Complete!" : `${prog.remaining} hrs left to earn`;

  card.innerHTML = `
    <div>
      <span class="small-text">Live Credit Tracker</span>
      <h2>${prog.goal}-Hour Graduation Target</h2>
    </div>
    <div class="stack-box">
      <div class="progress-top">
        <span class="big-number">${prog.percent}%</span>
        <span class="muted-text">${prog.earned} / ${prog.goal} hrs</span>
      </div>
      <div class="progress-bar bar-dark">
        <div class="progress-fill" style="width: ${prog.percent}%"></div>
      </div>
      <p><strong>${statusText}</strong></p>
      <p class="muted-text">Average Score: <strong>${prog.average}/100</strong></p>
      <p class="muted-text">Attended <strong>${prog.count}</strong> seminar(s) · <strong>${data.savedIds.length}</strong> bookmarked.</p>
    </div>
    <div class="btn-row">
      <a class="btn btn-orange" href="tracker.html">Open Credit Tracker</a>
      <a class="btn btn-white" href="seminars.html">QR Check-In</a>
    </div>
  `;
}

const currentUser = checkAccess();
setupMenu();
showUserNav(currentUser);
setupLogin();
setupFaq();
showHomeProgress();
