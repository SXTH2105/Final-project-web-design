let teacherData = loadData();

function clearErrors(form) {
  const errors = form.querySelectorAll(".error-text");
  for (let i = 0; i < errors.length; i++) {
    errors[i].textContent = "";
  }
}

function toggleActivityFields() {
  const type = document.getElementById("semActivity").value;
  document.getElementById("reflectionBox").hidden = type !== "reflection";
  document.getElementById("quizBox").hidden = type !== "quiz";
}

function openQrPopup(sem) {
  document.getElementById("qrBody").innerHTML = `
    <div class="tags">
      <span class="tag tag-orange">${sem.organizer}</span>
      <span class="tag tag-green">+${sem.hours}h</span>
    </div>
    <h2 class="gap-top">${sem.title}</h2>
    <p class="muted-text gap-bottom">Mockup QR image for demo. Students enter this code on the Seminars page.</p>
    <div class="qr-box">
      <img class="qr-img" src="img/qr-mockup.svg" alt="Mockup QR code for ${sem.title}">
      <div class="code-box">${sem.code}</div>
    </div>
  `;
  openPopup("qrPopup");
}

function showPortalLists() {
  const all = getAllSeminars(teacherData);

  // Datalist suggestions for the Share Resource form
  let titlesHtml = "";
  for (let i = 0; i < all.length; i++) {
    titlesHtml += `<option value="${all[i].title}"></option>`;
  }
  document.getElementById("seminarTitles").innerHTML = titlesHtml;

  // Published seminars list
  let semHtml = "";
  for (let i = 0; i < all.length; i++) {
    const sem = all[i];
    let isNew = false;
    for (let j = 0; j < teacherData.newSeminars.length; j++) {
      if (teacherData.newSeminars[j].id === sem.id) {
        isNew = true;
      }
    }
    const removeBtn = isNew
      ? `<button type="button" class="btn btn-white btn-small remove-sem" data-id="${sem.id}">Remove</button>`
      : "";

    semHtml += `
      <div class="list-item">
        <div>
          <div class="tags">
            <span class="tag tag-blue">${sem.track}</span>
            <span class="tag tag-orange">${sem.organizer}</span>
            <span class="tag tag-green">+${sem.hours}h</span>
          </div>
          <strong>${sem.title}</strong>
          <div class="muted-text">${sem.date} · ${sem.time} · ${sem.room}</div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-orange btn-small qr-btn" data-id="${sem.id}">Show QR</button>
          ${removeBtn}
        </div>
      </div>
    `;
  }
  const semBox = document.getElementById("portalSeminars");
  semBox.innerHTML = semHtml;

  // Published resources list
  const resBox = document.getElementById("portalResources");
  if (teacherData.newResources.length === 0) {
    resBox.innerHTML = `<p class="muted-text">No speaker resources added yet. Use Share Resource to publish links.</p>`;
  } else {
    let resHtml = "";
    for (let i = 0; i < teacherData.newResources.length; i++) {
      const res = teacherData.newResources[i];
      resHtml += `
        <div class="list-item">
          <div>
            <div class="tags">
              <span class="tag tag-blue">${res.track}</span>
              <span class="tag tag-orange">${res.type}</span>
            </div>
            <strong>${res.seminarTitle}</strong>
            <div class="muted-text">${res.speaker} · ${res.role}</div>
            <div class="muted-text"><a href="${res.url}" target="_blank">Open ↗</a> · ${res.contact}</div>
          </div>
          <button type="button" class="btn btn-white btn-small remove-res" data-id="${res.id}">Remove</button>
        </div>
      `;
    }
    resBox.innerHTML = resHtml;
  }

  // QR button listeners
  const qrBtns = semBox.querySelectorAll(".qr-btn");
  for (let i = 0; i < qrBtns.length; i++) {
    qrBtns[i].addEventListener("click", function () {
      const id = qrBtns[i].getAttribute("data-id");
      for (let j = 0; j < all.length; j++) {
        if (all[j].id === id) {
          openQrPopup(all[j]);
        }
      }
    });
  }

  // Remove custom seminar buttons
  const remSemBtns = semBox.querySelectorAll(".remove-sem");
  for (let i = 0; i < remSemBtns.length; i++) {
    remSemBtns[i].addEventListener("click", function () {
      const id = remSemBtns[i].getAttribute("data-id");
      const next = [];
      for (let j = 0; j < teacherData.newSeminars.length; j++) {
        if (teacherData.newSeminars[j].id !== id) {
          next.push(teacherData.newSeminars[j]);
        }
      }
      teacherData.newSeminars = next;
      saveData(teacherData);
      showPortalLists();
    });
  }

  // Remove custom resource buttons
  const remResBtns = resBox.querySelectorAll(".remove-res");
  for (let i = 0; i < remResBtns.length; i++) {
    remResBtns[i].addEventListener("click", function () {
      const id = remResBtns[i].getAttribute("data-id");
      const next = [];
      for (let j = 0; j < teacherData.newResources.length; j++) {
        if (teacherData.newResources[j].id !== id) {
          next.push(teacherData.newResources[j]);
        }
      }
      teacherData.newResources = next;
      saveData(teacherData);
      showPortalLists();
    });
  }
}

if (document.getElementById("seminarForm")) {
  setupTabs(".portal-tab");
  setupPopupClose("qrPopup", "closeQr");
  toggleActivityFields();
  document.getElementById("semActivity").addEventListener("change", toggleActivityFields);

  // Required hours form
  const hoursInput = document.getElementById("requiredHours");
  hoursInput.value = teacherData.requiredHours;
  document.getElementById("hoursForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const hours = Number(hoursInput.value);
    const errEl = document.getElementById("errHours");
    const msgEl = document.getElementById("hoursMsg");

    if (!hours || hours < 1 || hours > 60) {
      errEl.textContent = "Enter required credit hours between 1 and 60.";
      msgEl.innerHTML = "";
      return;
    }

    errEl.textContent = "";
    teacherData.requiredHours = Math.round(hours * 10) / 10;
    saveData(teacherData);
    msgEl.innerHTML = `<div class="msg-box msg-success">Updated to <strong>${teacherData.requiredHours} hrs</strong>.</div>`;
  });

  // Post New Seminar form
  const seminarForm = document.getElementById("seminarForm");
  seminarForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors(seminarForm);

    const title = document.getElementById("semTitle").value.trim();
    const date = document.getElementById("semDate").value.trim();
    const time = document.getElementById("semTime").value.trim();
    const room = document.getElementById("semRoom").value.trim();
    const hours = Number(document.getElementById("semHours").value);
    const track = document.getElementById("semTrack").value.trim();
    const organizer = document.getElementById("semOrganizer").value.trim();
    const activity = document.getElementById("semActivity").value;
    const summary = document.getElementById("semSummary").value.trim();
    const prompt = document.getElementById("semPrompt").value.trim();
    const question = document.getElementById("semQuestion").value.trim();
    const opt0 = document.getElementById("semOpt0").value.trim();
    const opt1 = document.getElementById("semOpt1").value.trim();
    const opt2 = document.getElementById("semOpt2").value.trim();
    const answer = Number(document.getElementById("semAnswer").value);

    let ok = true;
    if (title.length < 3) {
      document.getElementById("errSemTitle").textContent = "Enter at least 3 characters.";
      ok = false;
    }
    if (date.length < 3) {
      document.getElementById("errSemDate").textContent = "Enter a date.";
      ok = false;
    }
    if (time.length < 3) {
      document.getElementById("errSemTime").textContent = "Enter a time range.";
      ok = false;
    }
    if (room.length < 2) {
      document.getElementById("errSemRoom").textContent = "Enter a venue or link.";
      ok = false;
    }
    if (!hours || hours < 0.5 || hours > 12) {
      document.getElementById("errSemHours").textContent = "Enter hours between 0.5 and 12.";
      ok = false;
    }
    if (track === "") {
      document.getElementById("errSemTrack").textContent = "Choose a track.";
      ok = false;
    }
    if (organizer.length < 2) {
      document.getElementById("errSemOrganizer").textContent = "Enter the organizer.";
      ok = false;
    }
    if (summary.length < 10) {
      document.getElementById("errSemSummary").textContent = "Enter at least 10 characters.";
      ok = false;
    }
    if (activity === "reflection" && prompt.length < 10) {
      document.getElementById("errSemPrompt").textContent = "Enter a reflection prompt.";
      ok = false;
    }
    if (activity === "quiz") {
      if (question.length < 8) {
        document.getElementById("errSemQuestion").textContent = "Enter a quiz question.";
        ok = false;
      }
      if (opt0 === "") {
        document.getElementById("errSemOpt0").textContent = "Enter Option A.";
        ok = false;
      }
      if (opt1 === "") {
        document.getElementById("errSemOpt1").textContent = "Enter Option B.";
        ok = false;
      }
      if (opt2 === "") {
        document.getElementById("errSemOpt2").textContent = "Enter Option C.";
        ok = false;
      }
    }

    const msgEl = document.getElementById("seminarMsg");
    if (!ok) {
      msgEl.innerHTML = "";
      return;
    }

    const code = "CADT-" + String(Date.now()).slice(-4);
    const newSem = {
      id: "new-sem-" + Date.now(),
      title: title,
      date: date,
      time: time,
      room: room,
      hours: Math.round(hours * 10) / 10,
      track: track,
      status: "upcoming",
      organizer: organizer,
      format: "On-Campus",
      audience: "Open to CADT Students",
      speakerId: "cadt-idri",
      poster: "img/poster-web-clinic.svg",
      registerUrl: "",
      code: code,
      activity: activity,
      summary: summary,
      agenda: ["Topic overview & live Q&A"],
    };

    if (activity === "reflection") {
      newSem.prompt = prompt;
    } else if (activity === "quiz") {
      newSem.question = question;
      newSem.options = [opt0, opt1, opt2];
      newSem.answer = answer;
    }

    teacherData.newSeminars.unshift(newSem);
    saveData(teacherData);
    seminarForm.reset();
    toggleActivityFields();
    showPortalLists();
    msgEl.innerHTML = `<div class="msg-box msg-success">Seminar added with code <strong>${code}</strong>! View on <a href="seminars.html">Seminars</a>.</div>`;
  });

  // Share Resource form
  const resourceForm = document.getElementById("resourceForm");
  resourceForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors(resourceForm);

    const speaker = document.getElementById("resSpeaker").value.trim();
    const role = document.getElementById("resRole").value.trim();
    const seminarTitle = document.getElementById("resTitle").value.trim();
    const track = document.getElementById("resTrack").value.trim();
    const url = document.getElementById("resUrl").value.trim();
    const contact = document.getElementById("resContact").value.trim();
    const note = document.getElementById("resBio").value.trim();

    let ok = true;
    if (speaker.length < 2) {
      document.getElementById("errResSpeaker").textContent = "Enter speaker name.";
      ok = false;
    }
    if (role.length < 2) {
      document.getElementById("errResRole").textContent = "Enter speaker role.";
      ok = false;
    }
    if (seminarTitle.length < 3) {
      document.getElementById("errResTitle").textContent = "Enter seminar title.";
      ok = false;
    }
    if (track === "") {
      document.getElementById("errResTrack").textContent = "Choose a track.";
      ok = false;
    }
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      document.getElementById("errResUrl").textContent = "Start link with http:// or https://.";
      ok = false;
    }
    if (contact.length < 3) {
      document.getElementById("errResContact").textContent = "Enter contact info.";
      ok = false;
    }

    const msgEl = document.getElementById("resourceMsg");
    if (!ok) {
      msgEl.innerHTML = "";
      return;
    }

    teacherData.newResources.unshift({
      id: "new-res-" + Date.now(),
      seminarTitle: seminarTitle,
      speaker: speaker,
      role: role,
      track: track,
      type: "Speaker Link",
      url: url,
      contact: contact,
      note: note || "Shared by speaker after the seminar.",
    });

    saveData(teacherData);
    resourceForm.reset();
    showPortalLists();
    msgEl.innerHTML = `<div class="msg-box msg-success">Resource added! View it inside Details on <a href="seminars.html">Seminars</a>.</div>`;
  });

  showPortalLists();
}
