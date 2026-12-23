let seminarData = loadData();
let activeStatus = "all";

function getBadge(sem) {
  if (sem.activity === "quiz") {
    return `<span class="tag tag-orange">QR + Quiz</span>`;
  }
  if (sem.activity === "reflection") {
    return `<span class="tag tag-blue">QR + Reflection</span>`;
  }
  return `<span class="tag tag-green">QR Check-In</span>`;
}

function findSeminar(id) {
  const all = getAllSeminars(seminarData);
  for (let i = 0; i < all.length; i++) {
    if (all[i].id === id) {
      return all[i];
    }
  }
  return null;
}

function getFilteredSeminars() {
  const all = getAllSeminars(seminarData);
  const text = document.getElementById("searchInput").value.trim().toLowerCase();
  const track = document.getElementById("trackFilter").value;
  const result = [];

  for (let i = 0; i < all.length; i++) {
    const sem = all[i];
    const matchTrack = track === "all" || sem.track === track;
    const matchStatus = activeStatus === "all" || sem.status === activeStatus;
    const matchText =
      text === "" ||
      sem.title.toLowerCase().includes(text) ||
      sem.summary.toLowerCase().includes(text) ||
      sem.track.toLowerCase().includes(text) ||
      sem.organizer.toLowerCase().includes(text);

    if (matchTrack && matchStatus && matchText) {
      result.push(sem);
    }
  }

  return result;
}

function showSeminars() {
  const grid = document.getElementById("seminarList");
  const items = getFilteredSeminars();

  if (items.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted-text">No seminars match your search. Try clearing your filter.</p></div>`;
    return;
  }

  let html = "";
  for (let i = 0; i < items.length; i++) {
    const sem = items[i];
    const speaker = getSpeaker(sem.speakerId);
    const isSaved = seminarData.savedIds.includes(sem.id);
    const record = seminarData.attended[sem.id];

    const statusClass = sem.status === "upcoming" ? "tag-green" : "";
    const statusText = sem.status === "upcoming" ? "Upcoming" : "Past";
    const saveClass = isSaved ? "btn-orange" : "btn-white";
    const saveText = isSaved ? "Going ✓" : "Going";
    const checkClass = record ? "btn-green" : "";
    const checkText = record ? `Checked In (${record.total}/100)` : `QR Check-In (+${sem.hours}h)`;

    html += `
      <article class="card seminar-card">
        <div class="card-img">
          <img src="${sem.poster}" alt="${sem.title} poster">
          <span class="hours-tag">+${sem.hours}h Credit</span>
        </div>
        <div class="card-body">
          <div class="tags">
            <span class="tag tag-orange">${sem.organizer}</span>
            <span class="tag ${statusClass}">${statusText}</span>
            <span class="tag tag-blue">${sem.format}</span>
            ${getBadge(sem)}
          </div>
          <h2>${sem.title}</h2>
          <p class="muted-text">${sem.date} · ${sem.time}<br>${sem.room}</p>
          <div class="speaker-row">
            <img class="speaker-img" src="${speaker.avatar}" alt="${speaker.name} portrait">
            <span>${speaker.name}</span>
          </div>
          <div class="card-bottom">
            <button type="button" class="btn btn-white btn-small details-btn" data-id="${sem.id}">Details</button>
            <div class="btn-row">
              <button type="button" class="btn btn-small ${saveClass} save-btn" data-id="${sem.id}">${saveText}</button>
              <button type="button" class="btn btn-small ${checkClass} checkin-btn" data-id="${sem.id}">${checkText}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  grid.innerHTML = html;

  const detailsBtns = grid.querySelectorAll(".details-btn");
  for (let i = 0; i < detailsBtns.length; i++) {
    detailsBtns[i].addEventListener("click", function () {
      openDetails(detailsBtns[i].getAttribute("data-id"));
    });
  }

  const saveBtns = grid.querySelectorAll(".save-btn");
  for (let i = 0; i < saveBtns.length; i++) {
    saveBtns[i].addEventListener("click", function () {
      toggleSaved(saveBtns[i].getAttribute("data-id"));
    });
  }

  const checkBtns = grid.querySelectorAll(".checkin-btn");
  for (let i = 0; i < checkBtns.length; i++) {
    checkBtns[i].addEventListener("click", function () {
      openCheckIn(checkBtns[i].getAttribute("data-id"), "");
    });
  }
}

function toggleSaved(id) {
  if (seminarData.savedIds.includes(id)) {
    const newList = [];
    for (let i = 0; i < seminarData.savedIds.length; i++) {
      if (seminarData.savedIds[i] !== id) {
        newList.push(seminarData.savedIds[i]);
      }
    }
    seminarData.savedIds = newList;
  } else {
    seminarData.savedIds.push(id);
  }
  saveData(seminarData);
  showSeminars();
}

function openDetails(id) {
  const sem = findSeminar(id);
  if (!sem) {
    return;
  }

  const speaker = getSpeaker(sem.speakerId);
  const resources = getSeminarResources(sem, seminarData);
  const record = seminarData.attended[sem.id];
  const speakerName = sem.coSpeakerId
    ? `${speaker.name} & ${getSpeaker(sem.coSpeakerId).name}`
    : speaker.name;

  let agendaHtml = "";
  for (let i = 0; i < sem.agenda.length; i++) {
    agendaHtml += `<li>${sem.agenda[i]}</li>`;
  }

  let resHtml = `<p class="muted-text">No slides or extra materials uploaded yet.</p>`;
  if (resources.length > 0) {
    resHtml = "";
    for (let i = 0; i < resources.length; i++) {
      const res = resources[i];
      resHtml += `
        <div class="list-item">
          <div>
            <div class="tags">
              <span class="tag tag-orange">${res.type}</span>
              <span class="muted-text">${res.contact}</span>
            </div>
            <div class="muted-text">${res.note}</div>
          </div>
          <a class="btn btn-white btn-small" href="${res.url}" target="_blank">Open ↗</a>
        </div>
      `;
    }
  }

  const regBtn = sem.registerUrl
    ? `<a class="btn btn-white btn-small" href="${sem.registerUrl}" target="_blank">Official Registration ↗</a>`
    : "";
  const checkLabel = record ? "View Receipt" : `QR Check-In (+${sem.hours}h)`;

  document.getElementById("popupBody").innerHTML = `
    <div class="popup-grid">
      <img class="popup-img" src="${sem.poster}" alt="${sem.title} poster">
      <div>
        <div class="tags">
          <span class="tag tag-orange">${sem.organizer}</span>
          <span class="tag tag-blue">${sem.track}</span>
          <span class="tag tag-green">+${sem.hours}h Credit</span>
          ${getBadge(sem)}
        </div>
        <h2 class="gap-top">${sem.title}</h2>
        <p class="muted-text gap-bottom">${sem.date} · ${sem.time}<br>${sem.room} (${sem.format})</p>
        <p class="tag gap-bottom">${sem.audience}</p>
        <p class="gap-bottom">${sem.summary}</p>
        <h3>Session Agenda</h3>
        <ul class="agenda-list gap-bottom">${agendaHtml}</ul>
        <div class="speaker-row line-top">
          <img class="speaker-img-big" src="${speaker.avatar}" alt="${speaker.name} portrait">
          <div>
            <strong>${speakerName}</strong>
            <div class="muted-text">${speaker.role} · ${speaker.org}</div>
            <p class="muted-text">${speaker.bio}</p>
            <div class="btn-row gap-top">
              <span class="muted-text">Telegram: <strong>${speaker.telegram}</strong></span>
              <a class="btn btn-white btn-small" href="${speaker.linkedin}" target="_blank">LinkedIn</a>
              <a class="btn btn-white btn-small" href="mailto:${speaker.email}">Email</a>
            </div>
          </div>
        </div>
        <div class="line-top">
          <h3 class="gap-bottom">Slides &amp; Resources</h3>
          ${resHtml}
        </div>
        <div class="btn-row gap-top">
          <button type="button" class="btn btn-orange btn-small" id="popupCheckBtn">${checkLabel}</button>
          ${regBtn}
        </div>
      </div>
    </div>
  `;

  document.getElementById("popupCheckBtn").addEventListener("click", function () {
    openCheckIn(sem.id, "");
  });

  openPopup("seminarPopup");
}

function showReceipt(sem, record) {
  const badgeClass = record.status === "Present" ? "tag-green" : "tag-orange";
  const reflectionBox = record.reflection
    ? `<div class="card"><strong>Submitted Reflection</strong><p class="muted-text">${record.reflection}</p></div>`
    : "";

  return `
    <div class="demo-box gap-bottom">
      <div class="row-between">
        <span class="tag ${badgeClass}">${record.status} (${record.attendancePts}/50)</span>
        <span class="tag tag-dark">Total Score: ${record.total}/100</span>
      </div>
      <div class="muted-text">Attendance: <strong>${record.attendancePts}/50</strong> · Activity: <strong>${record.activityPts}/50</strong> · Credit: <strong>+${sem.hours}h</strong></div>
    </div>
    ${reflectionBox}
  `;
}

function showCheckInForm(sem) {
  let activityHtml = `<p class="muted-text gap-bottom">QR attendance only — 50/50 activity points are given automatically.</p>`;

  if (sem.activity === "quiz") {
    let optionsHtml = "";
    for (let i = 0; i < sem.options.length; i++) {
      optionsHtml += `
        <label class="quiz-option">
          <input type="radio" name="quizChoice" value="${i}">
          <span>${sem.options[i]}</span>
        </label>
      `;
    }
    activityHtml = `
      <div class="form-group">
        <label>Post-Seminar Quiz (50%)</label>
        <p>${sem.question}</p>
        ${optionsHtml}
      </div>
    `;
  } else if (sem.activity === "reflection") {
    activityHtml = `
      <div class="form-group">
        <label for="reflectionInput">Post-Seminar Reflection (50% · min. 20 characters)</label>
        <p class="muted-text">${sem.prompt}</p>
        <textarea id="reflectionInput" rows="3" placeholder="Write one takeaway..."></textarea>
      </div>
    `;
  }

  return `
    <form id="checkInForm">
      <div id="checkInMsg"></div>
      <div class="form-group">
        <label for="codeInput">Seminar Check-In Code</label>
        <div class="btn-row">
          <input id="codeInput" class="input-field" style="flex:1;" type="text" placeholder="Example: ${sem.code}">
          <button type="button" id="fillCodeBtn" class="btn btn-white btn-small">Fill Demo Code</button>
        </div>
      </div>
      <div class="form-group">
        <label for="statusSelect">Attendance Status (50%)</label>
        <select id="statusSelect">
          <option value="Present">Present (50/50)</option>
          <option value="Late">Late (30/50)</option>
        </select>
      </div>
      ${activityHtml}
      <button type="submit" class="btn btn-orange">Verify Code &amp; Save</button>
    </form>
  `;
}

function openCheckIn(id, messageHtml) {
  const sem = findSeminar(id);
  if (!sem) {
    return;
  }

  const record = seminarData.attended[sem.id];
  const content = record ? showReceipt(sem, record) : showCheckInForm(sem);

  document.getElementById("popupBody").innerHTML = `
    <div class="tags">
      <span class="tag tag-orange">${sem.organizer}</span>
      <span class="tag tag-green">+${sem.hours}h Credit</span>
      ${getBadge(sem)}
    </div>
    <h2 class="gap-top">${sem.title}</h2>
    <p class="muted-text gap-bottom">${sem.date} · ${sem.time} · ${sem.room}</p>
    ${messageHtml}
    ${content}
  `;

  const fillBtn = document.getElementById("fillCodeBtn");
  const codeInput = document.getElementById("codeInput");
  if (fillBtn) {
    fillBtn.addEventListener("click", function () {
      codeInput.value = sem.code;
    });
  }

  const form = document.getElementById("checkInForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const msgBox = document.getElementById("checkInMsg");

      if (codeInput.value.trim().toUpperCase() !== sem.code.toUpperCase()) {
        msgBox.innerHTML = `<div class="msg-box msg-error">Wrong check-in code. Click Fill Demo Code or ask your lecturer.</div>`;
        return;
      }

      const status = document.getElementById("statusSelect").value;
      const attPts = status === "Late" ? 30 : 50;
      let actPts = 50;
      let reflection = "";

      if (sem.activity === "quiz") {
        const picked = form.querySelector('input[name="quizChoice"]:checked');
        if (!picked) {
          msgBox.innerHTML = `<div class="msg-box msg-error">Please choose an answer for the quiz.</div>`;
          return;
        }
        actPts = Number(picked.value) === Number(sem.answer) ? 50 : 0;
      } else if (sem.activity === "reflection") {
        reflection = document.getElementById("reflectionInput").value.trim();
        if (reflection.length < 20) {
          msgBox.innerHTML = `<div class="msg-box msg-error">Please write at least 20 characters.</div>`;
          return;
        }
      }

      seminarData.attended[sem.id] = {
        status: status,
        attendancePts: attPts,
        activityPts: actPts,
        total: attPts + actPts,
        reflection: reflection,
      };

      const remainingSaved = [];
      for (let i = 0; i < seminarData.savedIds.length; i++) {
        if (seminarData.savedIds[i] !== sem.id) {
          remainingSaved.push(seminarData.savedIds[i]);
        }
      }
      seminarData.savedIds = remainingSaved;

      saveData(seminarData);
      showSeminars();
      openCheckIn(sem.id, `<div class="msg-box msg-success">Check-in saved! Score recorded.</div>`);
    });
  }

  openPopup("seminarPopup");
}

if (document.getElementById("seminarList")) {
  setupPopupClose("seminarPopup", "closePopup");
  document.getElementById("searchInput").addEventListener("input", showSeminars);
  document.getElementById("trackFilter").addEventListener("change", showSeminars);

  const statusTabs = document.querySelectorAll(".status-tab");
  for (let i = 0; i < statusTabs.length; i++) {
    statusTabs[i].addEventListener("click", function () {
      for (let j = 0; j < statusTabs.length; j++) {
        statusTabs[j].classList.remove("active-tab");
      }
      statusTabs[i].classList.add("active-tab");
      activeStatus = statusTabs[i].getAttribute("data-status");
      showSeminars();
    });
  }

  showSeminars();
}
