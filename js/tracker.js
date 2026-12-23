let trackerData = loadData();

function updatePace(prog) {
  const weeksInput = document.getElementById("weeksInput");
  const paceText = document.getElementById("paceText");
  let weeks = Number(weeksInput.value);
  if (!weeks || weeks < 1) {
    weeks = 1;
  }

  if (prog.remaining === 0) {
    paceText.innerHTML = `<strong>0 seminars left</strong> — your credit requirement is complete.`;
    return;
  }

  const needed = Math.ceil(prog.remaining / 2);
  const perWeek = (needed / weeks).toFixed(1);
  paceText.innerHTML = `You need about <strong>${needed} seminar(s)</strong> (~2h each), which is <strong>${perWeek} per week</strong>.`;
}

function showTracker() {
  const all = getAllSeminars(trackerData);
  const prog = getProgress(trackerData);

  document.getElementById("requiredHoursText").textContent = `${prog.goal} hrs`;

  const badgeClass = prog.done ? "tag-green" : "tag-orange";
  const summary = prog.done
    ? "Requirement complete! Ready for graduation check."
    : `${prog.remaining} hour(s) remaining (${prog.percent}% complete).`;

  document.getElementById("progressCard").innerHTML = `
    <div class="row-between">
      <h2>Credit &amp; Score Progress</h2>
      <div class="tags">
        <span class="tag ${badgeClass}">${prog.earned} / ${prog.goal} hours</span>
        <span class="tag tag-dark">Avg Score: ${prog.average} / 100</span>
      </div>
    </div>
    <div class="progress-top">
      <span class="big-number">${prog.percent}%</span>
      <span class="muted-text">${prog.count} seminar(s) completed</span>
    </div>
    <div class="progress-bar">
      <div class="progress-fill" style="width: ${prog.percent}%"></div>
    </div>
    <p><strong>${summary}</strong></p>
    <p class="muted-text">Scoring: Attendance 50% (Present 50 / Late 30) + Quiz or Reflection 50%.</p>
  `;

  updatePace(prog);

  // Attended list
  const attendedList = document.getElementById("attendedList");
  let attendedHtml = "";
  for (let i = 0; i < all.length; i++) {
    const sem = all[i];
    const rec = trackerData.attended[sem.id];
    if (rec) {
      const statusClass = rec.status === "Present" ? "tag-green" : "tag-orange";
      const quote = rec.reflection
        ? `<div class="muted-text">Reflection: "${rec.reflection}"</div>`
        : "";

      attendedHtml += `
        <div class="list-item">
          <div>
            <div class="tags">
              <span class="tag ${statusClass}">${rec.status} (${rec.attendancePts}/50)</span>
              <span class="tag tag-dark">${rec.total}/100</span>
            </div>
            <strong>${sem.title}</strong>
            <div class="muted-text">${sem.date} · +${sem.hours}h · Attendance ${rec.attendancePts}/50 + Activity ${rec.activityPts}/50</div>
            ${quote}
          </div>
          <button type="button" class="btn btn-white btn-small no-print remove-attended" data-id="${sem.id}">Remove</button>
        </div>
      `;
    }
  }
  attendedList.innerHTML = attendedHtml || `<p class="muted-text">No checked-in seminars yet. Go to Seminars to check in.</p>`;

  // Saved bookmarks list
  const savedList = document.getElementById("savedList");
  let savedHtml = "";
  for (let i = 0; i < all.length; i++) {
    const sem = all[i];
    if (trackerData.savedIds.includes(sem.id)) {
      savedHtml += `
        <div class="list-item">
          <div>
            <div class="tags">
              <span class="tag tag-blue">${sem.track}</span>
              <span class="tag tag-green">+${sem.hours}h</span>
            </div>
            <strong>${sem.title}</strong>
            <div class="muted-text">${sem.date} · ${sem.time} · ${sem.room}</div>
          </div>
          <div class="btn-row no-print">
            <a class="btn btn-orange btn-small" href="seminars.html">Go to Check-In</a>
            <button type="button" class="btn btn-white btn-small remove-saved" data-id="${sem.id}">Remove</button>
          </div>
        </div>
      `;
    }
  }
  savedList.innerHTML = savedHtml || `<p class="muted-text">No upcoming bookmarks yet. Click Going on any seminar to save it here.</p>`;

  const remAttBtns = attendedList.querySelectorAll(".remove-attended");
  for (let i = 0; i < remAttBtns.length; i++) {
    remAttBtns[i].addEventListener("click", function () {
      delete trackerData.attended[remAttBtns[i].getAttribute("data-id")];
      saveData(trackerData);
      showTracker();
    });
  }

  const remSavedBtns = savedList.querySelectorAll(".remove-saved");
  for (let i = 0; i < remSavedBtns.length; i++) {
    remSavedBtns[i].addEventListener("click", function () {
      const id = remSavedBtns[i].getAttribute("data-id");
      const next = [];
      for (let j = 0; j < trackerData.savedIds.length; j++) {
        if (trackerData.savedIds[j] !== id) {
          next.push(trackerData.savedIds[j]);
        }
      }
      trackerData.savedIds = next;
      saveData(trackerData);
      showTracker();
    });
  }
}

if (document.getElementById("progressCard")) {
  setupTabs(".tracker-tab");
  document.getElementById("weeksInput").addEventListener("input", function () {
    updatePace(getProgress(trackerData));
  });
  document.getElementById("printBtn").addEventListener("click", function () {
    window.print();
  });
  showTracker();
}
