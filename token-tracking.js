const trackingText = {
  en: {sample:"Sample queue",kicker:"YOUR VISIT, AT A GLANCE",title:"Live Token Tracking",subtitle:"Follow the queue and know when your turn is getting closer.",yourToken:"YOUR TOKEN NUMBER",doctorLabel:"Doctor",doctor:"Dr. Meera Krishnan · General Medicine",waiting:"Waiting",progress:"Your place in the queue",comingUp:"Your turn is getting closer",queueStarted:"Queue started",yourTurn:"Your turn",currentlyConsulting:"Currently consulting",nowWithDoctor:"Now with the doctor",aheadLabel:"Patients ahead of you",patients:"patients",includingConsulting:"Including the patient being seen",estimatedWait:"Estimated waiting time",minutes:"min",estimateOnly:"An estimate; actual time may vary",doctorArrival:"DOCTOR ARRIVAL STATUS",arrived:"Arrived · Available",arrivalNote:"Dr. Meera Krishnan is at the hospital.",refresh:"Refresh Queue",dashboard:"Back to Patient Dashboard",lastUpdated:"Last updated",sampleNote:"Sample queue data is shown for demonstration. Live hospital updates are not connected.",consulting:"Consulting",completed:"Completed",nowConsulting:"You are being seen now",turnComplete:"Your consultation is complete",updating:"Queue refreshed",justNow:"just now",minuteAgo:"a moment ago"},
  ta: {sample:"மாதிரி வரிசை",kicker:"உங்கள் வருகை நிலவரம்",title:"நேரடி டோக்கன் கண்காணிப்பு",subtitle:"வரிசையைப் பார்த்து உங்கள் முறை எப்போது வரும் என்பதை அறியவும்.",yourToken:"உங்கள் டோக்கன் எண்",doctorLabel:"மருத்துவர்",doctor:"டாக்டர் மீரா கிருஷ்ணன் · பொது மருத்துவம்",waiting:"காத்திருக்கிறது",progress:"வரிசையில் உங்கள் இடம்",comingUp:"உங்கள் முறை நெருங்குகிறது",queueStarted:"வரிசை தொடக்கம்",yourTurn:"உங்கள் முறை",currentlyConsulting:"தற்போது ஆலோசனையில்",nowWithDoctor:"மருத்துவருடன் தற்போது",aheadLabel:"உங்களுக்கு முன்னால்",patients:"நோயாளிகள்",includingConsulting:"ஆலோசனை பெறுபவரும் உட்பட",estimatedWait:"மதிப்பிடப்பட்ட காத்திருப்பு நேரம்",minutes:"நிமி",estimateOnly:"இது ஒரு மதிப்பீடு; நேரம் மாறலாம்",doctorArrival:"மருத்துவர் வருகை நிலை",arrived:"வந்துவிட்டார் · கிடைக்கிறார்",arrivalNote:"டாக்டர் மீரா கிருஷ்ணன் மருத்துவமனையில் உள்ளார்.",refresh:"வரிசையைப் புதுப்பி",dashboard:"நோயாளர் டாஷ்போர்டுக்குத் திரும்பு",lastUpdated:"கடைசியாகப் புதுப்பிக்கப்பட்டது",sampleNote:"விளக்கத்திற்காக மாதிரி வரிசை காட்டப்படுகிறது. மருத்துவமனை நேரடி புதுப்பிப்புகள் இணைக்கப்படவில்லை.",consulting:"ஆலோசனை நடைபெறுகிறது",completed:"முடிந்தது",nowConsulting:"உங்களுக்கு இப்போது ஆலோசனை நடைபெறுகிறது",turnComplete:"உங்கள் ஆலோசனை முடிந்தது",updating:"வரிசை புதுப்பிக்கப்பட்டது",justNow:"இப்போது",minuteAgo:"சில நிமிடங்களுக்கு முன்"}
};

let language = "en";
const queueStorageKey = "meditoken.queueState.v1";

function setLanguage(nextLanguage) {
  language = trackingText[nextLanguage] ? nextLanguage : "en";
  document.documentElement.lang = language;
  document.body.dataset.language = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = trackingText[language][element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelector("#tracking-appointment-label").textContent = language === "ta" ? "சந்திப்பு" : "Appointment";
  updateQueue();
}

function getSavedAppointment() {
  try {
    return JSON.parse(localStorage.getItem("meditoken.currentAppointment.v1") || "null");
  } catch {
    return null;
  }
}

function getSavedDoctorStatus(appointment) {
  if (!appointment?.doctorId) return appointment?.doctorArrivalStatus || "available";
  try {
    const statuses = JSON.parse(localStorage.getItem("meditoken.doctorStatuses.v1") || "{}");
    return statuses[appointment.doctorId] || appointment.doctorArrivalStatus || "available";
  } catch { return appointment.doctorArrivalStatus || "available"; }
}

function getQueueState() {
  const sampleState = {
    currentToken:"A-021",
    currentPatient:"R. Balasubramanian · Dr. Meera",
    waiting:[
      { token:"A-022", patient:"M. Lakshmi", doctor:"Dr. Meera", wait:"~10 min" },
      { token:"A-023", patient:"S. Kumar", doctor:"Dr. Meera", wait:"~20 min" },
      { token:"A-024", patient:"Anitha Kumar", doctor:"Dr. Meera", wait:"~25 min" },
      { token:"A-025", patient:"P. Rajan", doctor:"Dr. Meera", wait:"~35 min" },
      { token:"A-026", patient:"K. Devika", doctor:"Dr. Meera", wait:"~45 min" },
      { token:"A-027", patient:"J. Suresh", doctor:"Dr. Meera", wait:"~55 min" },
      { token:"A-028", patient:"L. Mohan", doctor:"Dr. Meera", wait:"~65 min" }
    ],
    completedTokens:[], completedCount:18, updatedAt:new Date().toISOString()
  };
  try {
    const stored = JSON.parse(localStorage.getItem(queueStorageKey) || "null");
    if (stored && Array.isArray(stored.waiting)) return stored;
    localStorage.setItem(queueStorageKey, JSON.stringify(sampleState));
  } catch { /* Use the built-in sample if localStorage is unavailable. */ }
  return sampleState;
}

function updateQueue() {
  const copy = trackingText[language];
  const appointment = getSavedAppointment();
  const queue = getQueueState();
  const patientToken = appointment?.tokenNumber || "A-024";
  const patientMatch = patientToken.match(/^([A-Z]+)-(\d+)$/);
  const queueMatch = (token) => {
    const match = String(token || "").match(/^([A-Z]+)-(\d+)$/);
    return patientMatch && match && match[1] === patientMatch[1] ? Number(match[2]) : null;
  };
  const patientNumber = patientMatch ? Number(patientMatch[2]) : null;
  const completed = (queue.completedTokens || []).includes(patientToken);
  const currentNumber = queueMatch(queue.currentToken);
  const currentAhead = currentNumber !== null && patientNumber !== null && currentNumber < patientNumber ? 1 : 0;
  const waitingAhead = queue.waiting.filter((item) => {
    const number = queueMatch(item.token);
    return number !== null && patientNumber !== null && number < patientNumber;
  }).length;
  const ahead = completed ? 0 : currentAhead + waitingAhead;
  const isConsulting = !completed && queue.currentToken === patientToken;
  const statusKey = completed ? "completed" : isConsulting ? "consulting" : "waiting";
  const wait = completed || isConsulting ? 0 : Math.ceil(ahead * (queue.minutesPerPatient || 8.33));
  const progress = completed ? 100 : isConsulting ? 91 : Math.min(89, Math.max(12, 42 + (3 - ahead) * 16));
  const status = document.querySelector("#queue-status");
  const statusLabel = { waiting:copy.waiting, consulting:copy.consulting, completed:copy.completed }[statusKey];
  status.className = `queue-status ${statusKey}`;
  document.querySelector("#queue-status-label").textContent = statusLabel;
  let consultingToken = queue.currentToken || "—";
  if (appointment?.tokenNumber) {
    document.querySelector("#patient-token-heading").textContent = appointment.tokenNumber;
    const doctorName = appointment.doctorName || "Dr. Meera Krishnan";
    const specialty = appointment.specialization || "General Medicine";
    document.querySelector("#tracking-doctor").textContent = `${doctorName} · ${specialty}`;
    const appointmentDate = appointment.appointmentDate
      ? new Intl.DateTimeFormat(language === "ta" ? "ta-IN" : "en-IN", { dateStyle:"medium" }).format(new Date(`${appointment.appointmentDate}T00:00:00`))
      : "";
    document.querySelector("#tracking-appointment").textContent = `${appointmentDate}${appointmentDate ? " · " : ""}${appointment.appointmentTime || ""}`;
  }
  document.querySelector("#current-token").textContent = consultingToken;
  document.querySelector("#ahead-count").textContent = ahead;
  document.querySelector("#wait-time").textContent = wait;
  document.querySelector("#progress-fill").style.width = `${progress}%`;
  document.querySelector("#progress-text").textContent = statusKey === "consulting" ? copy.nowConsulting : statusKey === "completed" ? copy.turnComplete : copy.comingUp;
  {
    const arrivalStatus = getSavedDoctorStatus(appointment || { doctorId:"meera" });
    const arrivalLabels = {
      available: language === "ta" ? "வந்துவிட்டார் · கிடைக்கிறார்" : "Arrived · Available",
      consulting: language === "ta" ? "வந்துவிட்டார் · ஆலோசனையில்" : "Arrived · Consulting",
      "not-arrived": language === "ta" ? "மருத்துவர் இன்னும் வரவில்லை" : "Doctor Not Arrived",
      "on-break": language === "ta" ? "வந்துவிட்டார் · இடைவேளையில்" : "Arrived · On Break",
      "on-way": language === "ta" ? "வழியில் உள்ளார்" : "On the way"
    };
    const notArrived = arrivalStatus === "not-arrived";
    const doctorName = appointment.doctorName || "Dr. Meera Krishnan";
    document.querySelector("#arrival-status").textContent = arrivalLabels[arrivalStatus] || arrivalLabels.available;
    document.querySelector("#arrival-note").textContent = notArrived
      ? (language === "ta" ? `${doctorName} இன்னும் மருத்துவமனைக்கு வரவில்லை.` : `${doctorName} has not arrived at the hospital yet.`)
      : (language === "ta" ? `${doctorName} மருத்துவமனையில் உள்ளார்.` : `${doctorName} is at the hospital.`);
    document.querySelector("#arrival-indicator").classList.toggle("not-arrived", notArrived);
  }
  const time = new Date();
  document.querySelector("#refresh-time").textContent = time.toLocaleTimeString(language === "ta" ? "ta-IN" : "en-IN", { hour: "numeric", minute: "2-digit" });
}

document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language)));
document.querySelector("#refresh-queue").addEventListener("click", (event) => {
  updateQueue();
  const button = event.currentTarget;
  button.classList.add("is-refreshing");
  window.setTimeout(() => button.classList.remove("is-refreshing"), 450);
});

updateQueue();
window.addEventListener("storage", (event) => {
  if ([queueStorageKey, "meditoken.doctorStatuses.v1", "meditoken.currentAppointment.v1"].includes(event.key)) updateQueue();
});
