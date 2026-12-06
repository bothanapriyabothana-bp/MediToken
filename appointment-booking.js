const bookingCopy = {
  en: {
    dashboard:"Patient dashboard",language:"Language",kicker:"YOUR NEXT STEP",title:"Book an appointment",subtitle:"Choose a doctor, select a time that works for you, and you’re all set.",stepDoctor:"YOUR DOCTOR",chooseDoctor:"Choose a doctor",selectDoctor:"Select doctor",weeklyAvailability:"Weekly availability",arrivalTime:"Scheduled hospital arrival",slotDuration:"Fixed slot duration",minutes:"minutes",stepDate:"DATE & TIME",chooseDate:"Choose date and time",appointmentDate:"Appointment date",availableSlots:"Available time slots",chooseSlot:"Select one time",openSlot:"Available",bookedSlot:"Booked",doctorNotArrived:"Doctor Not Arrived",notArrivedDetail:"You can still book an appointment. The doctor’s arrival status does not affect slot booking.",sampleNote:"Sample booking only. No payment or account sign-in is required.",confirm:"Confirm appointment",confirmed:"APPOINTMENT CONFIRMED",successTitle:"Your appointment is booked",yourToken:"Your token number",footer:"A little more care in every visit.",available:"Available",consulting:"Consulting",onWay:"On the way",notArrivedStatus:"Doctor Not Arrived",onBreak:"On Break",closed:"This doctor is not available on the selected day. Please choose another date.",noSlots:"No slots are available for this date. Please choose another day.",slotTaken:"That time was just booked. Please choose another available slot.",selectedDate:"Selected date",durationNote:"Each appointment is",mins:"minutes",bookedConfirmation:"Your visit with",at:"is booked for",dateWord:"on"
  },
  ta: {
    dashboard:"நோயாளர் டாஷ்போர்டு",language:"மொழி",kicker:"உங்கள் அடுத்த படி",title:"சந்திப்பைப் பதிவு செய்க",subtitle:"மருத்துவரையும் உங்களுக்கு ஏற்ற நேரத்தையும் தேர்ந்தெடுத்தால் போதும்.",stepDoctor:"உங்கள் மருத்துவர்",chooseDoctor:"மருத்துவரைத் தேர்வு செய்க",selectDoctor:"மருத்துவரைத் தேர்வு செய்க",weeklyAvailability:"வாராந்திர நேரம்",arrivalTime:"திட்டமிட்ட மருத்துவமனை வருகை",slotDuration:"நிலையான சந்திப்பு நேரம்",minutes:"நிமிடங்கள்",stepDate:"தேதி மற்றும் நேரம்",chooseDate:"தேதி மற்றும் நேரத்தைத் தேர்வு செய்க",appointmentDate:"சந்திப்பு தேதி",availableSlots:"கிடைக்கும் நேரங்கள்",chooseSlot:"ஒரு நேரத்தைத் தேர்ந்தெடுக்கவும்",openSlot:"கிடைக்கும்",bookedSlot:"முன்பதிவு செய்யப்பட்டது",doctorNotArrived:"மருத்துவர் இன்னும் வரவில்லை",notArrivedDetail:"நீங்கள் இப்போதும் சந்திப்பைப் பதிவு செய்யலாம். மருத்துவர் வருகை நிலை முன்பதிவை பாதிக்காது.",sampleNote:"மாதிரி முன்பதிவு மட்டுமே. கட்டணமோ கணக்கில் உள்நுழைவோ தேவையில்லை.",confirm:"சந்திப்பை உறுதிசெய்க",confirmed:"சந்திப்பு உறுதிசெய்யப்பட்டது",successTitle:"உங்கள் சந்திப்பு பதிவு செய்யப்பட்டது",yourToken:"உங்கள் டோக்கன் எண்",footer:"ஒவ்வொரு வருகையிலும் இன்னும் கொஞ்சம் அக்கறை.",available:"கிடைக்கிறார்",consulting:"ஆலோசனையில்",onWay:"வழியில் உள்ளார்",notArrivedStatus:"மருத்துவர் இன்னும் வரவில்லை",onBreak:"இடைவேளையில்",closed:"தேர்ந்தெடுத்த நாளில் இந்த மருத்துவர் இல்லை. வேறு தேதியைத் தேர்வு செய்யவும்.",noSlots:"இந்த நாளில் நேரங்கள் இல்லை. வேறு நாளைத் தேர்வு செய்யவும்.",slotTaken:"அந்த நேரம் இப்போது முன்பதிவு செய்யப்பட்டது. வேறு நேரத்தைத் தேர்வு செய்யவும்.",selectedDate:"தேர்ந்தெடுத்த தேதி",durationNote:"ஒவ்வொரு சந்திப்பும்",mins:"நிமிடங்கள்",bookedConfirmation:"உங்கள் சந்திப்பு",at:"நேரம்",dateWord:"தேதி"
  }
};

const doctors = {
  meera: { name:"Dr. Meera Krishnan", specialty:"General Medicine", initials:"MK", days:[1,2,3,4,5], daysEn:"Mon – Fri", daysTa:"திங்கள் – வெள்ளி", start:9, end:13, arrival:"9:30 AM", duration:15, status:"available", prefix:"A" },
  arjun: { name:"Dr. Arjun Raman", specialty:"Cardiology", initials:"AR", days:[1,3,5], daysEn:"Mon, Wed, Fri", daysTa:"திங்கள், புதன், வெள்ளி", start:10, end:14, arrival:"10:00 AM", duration:20, status:"consulting", prefix:"C" },
  shalini: { name:"Dr. Shalini Prakash", specialty:"Pediatrics", initials:"SP", days:[2,3,4,5,6], daysEn:"Tue – Sat", daysTa:"செவ்வாய் – சனி", start:11, end:15, arrival:"11:00 AM", duration:15, status:"not-arrived", prefix:"P" }
};

function loadDoctorStatuses() {
  try {
    const statuses = JSON.parse(localStorage.getItem("meditoken.doctorStatuses.v1") || "{}");
    Object.entries(statuses).forEach(([doctorId, status]) => {
      if (doctors[doctorId] && ["available", "not-arrived", "consulting", "on-break", "on-way"].includes(status)) doctors[doctorId].status = status;
    });
  } catch { /* Keep the built-in sample statuses. */ }
}

const dateInput = document.querySelector("#appointment-date");
const slotGrid = document.querySelector("#slot-grid");
const confirmButton = document.querySelector("#confirm-booking");
let language = "en";
let selectedSlot = "";
let sampleBookings = {};
let sampleTokens = [];
const storageKey = "meditoken.sample.bookings.v1";
const appointmentStorageKey = "meditoken.currentAppointment.v1";

function loadBookings() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    sampleBookings = saved.slots || {};
    sampleTokens = saved.tokens || [];
  } catch {
    sampleBookings = {};
    sampleTokens = [];
  }
}

function saveBookings(appointment) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ slots: sampleBookings, tokens: sampleTokens }));
    localStorage.setItem(appointmentStorageKey, JSON.stringify(appointment));
    return true;
  } catch {
    return false;
  }
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateFromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function translate(languageCode) {
  language = bookingCopy[languageCode] ? languageCode : "en";
  document.documentElement.lang = language;
  document.body.dataset.language = language;
  document.querySelector('label[for="patient-name"]').textContent = language === "ta" ? "நோயாளியின் பெயர்" : "Patient name";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = bookingCopy[language][element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderDoctor();
  renderSlots();
}

function currentDoctor() {
  return doctors[document.querySelector("#doctor-select").value];
}

function renderDoctor() {
  const doctor = currentDoctor();
  const status = document.querySelector("#arrival-status");
  const statusKey = { available:"available", consulting:"consulting", "on-way":"onWay", "not-arrived":"notArrivedStatus", "on-break":"onBreak" }[doctor.status];
  document.querySelector("#doctor-name").textContent = doctor.name;
  document.querySelector("#doctor-specialty").textContent = doctor.specialty;
  document.querySelector("#doctor-initials").textContent = doctor.initials;
  document.querySelector("#doctor-availability").textContent = `${language === "ta" ? doctor.daysTa : doctor.daysEn} · ${formatHour(doctor.start * 60)} – ${formatHour(doctor.end * 60)}`;
  document.querySelector("#doctor-arrival").textContent = doctor.arrival;
  document.querySelector("#doctor-duration").textContent = doctor.duration;
  document.querySelector("#arrival-label").textContent = bookingCopy[language][statusKey];
  status.className = `arrival-status ${doctor.status}`;
  document.querySelector("#not-arrived-note").hidden = doctor.status !== "not-arrived";
}

function formatHour(totalMinutes) {
  const hour = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60;
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${String(minute).padStart(2, "0")} ${suffix}`;
}

function availableDateFor(doctor, fromDate = new Date()) {
  const date = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  for (let offset = 0; offset < 14; offset += 1) {
    if (doctor.days.includes(date.getDay())) return date;
    date.setDate(date.getDate() + 1);
  }
  return date;
}

function renderSlots() {
  const doctor = currentDoctor();
  const date = dateFromKey(dateInput.value);
  const note = document.querySelector("#availability-note");
  slotGrid.replaceChildren();
  selectedSlot = "";
  confirmButton.disabled = true;
  if (!dateInput.value || Number.isNaN(date.getTime())) {
    note.textContent = bookingCopy[language].closed;
    note.className = "availability-note no-hours";
    document.querySelector("#slot-hint").textContent = "";
    return;
  }
  if (!doctor.days.includes(date.getDay())) {
    note.textContent = bookingCopy[language].closed;
    note.className = "availability-note no-hours";
    document.querySelector("#slot-hint").textContent = "";
    return;
  }
  note.textContent = `${bookingCopy[language].durationNote} ${doctor.duration} ${bookingCopy[language].mins}.`;
  note.className = "availability-note";
  const key = `${document.querySelector("#doctor-select").value}|${dateInput.value}`;
  const booked = new Set([formatHour(10 * 60), formatHour(11 * 60 + 30), ...(sampleBookings[key] || [])]);
  let count = 0;
  for (let time = doctor.start * 60; time + doctor.duration <= doctor.end * 60; time += doctor.duration) {
    const label = formatHour(time);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "slot-button";
    button.textContent = label;
    button.setAttribute("aria-pressed", "false");
    button.disabled = booked.has(label);
    if (button.disabled) {
      button.setAttribute("aria-label", `${label} — ${bookingCopy[language].bookedSlot}`);
    } else {
      button.addEventListener("click", () => {
        slotGrid.querySelectorAll(".slot-button:not(:disabled)").forEach((slot) => slot.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        selectedSlot = label;
        confirmButton.disabled = false;
      });
    }
    slotGrid.append(button);
    count += 1;
  }
  document.querySelector("#slot-hint").textContent = count ? bookingCopy[language].chooseSlot : bookingCopy[language].noSlots;
}

function uniqueToken(doctor) {
  let token;
  do {
    token = `${doctor.prefix}-${String(Math.floor(100 + Math.random() * 900))}`;
  } while (sampleTokens.includes(token));
  sampleTokens.push(token);
  return token;
}

document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => translate(button.dataset.language)));
document.querySelector("#doctor-select").addEventListener("change", () => {
  document.querySelector("#confirmation").hidden = true;
  const nextDate = availableDateFor(currentDoctor());
  dateInput.value = localDateKey(nextDate);
  renderDoctor();
  renderSlots();
});
dateInput.addEventListener("change", () => {
  document.querySelector("#confirmation").hidden = true;
  renderSlots();
});

confirmButton.addEventListener("click", () => {
  const doctor = currentDoctor();
  if (!selectedSlot) return;
  const patientNameInput = document.querySelector("#patient-name");
  const patientName = patientNameInput.value.trim();
  if (!patientName) {
    patientNameInput.reportValidity();
    document.querySelector("#availability-note").textContent = language === "ta" ? "தொடர உங்கள் பெயரை உள்ளிடவும்." : "Please enter the patient name to continue.";
    return;
  }
  const chosenDate = dateFromKey(dateInput.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (chosenDate < today) {
    document.querySelector("#availability-note").textContent = language === "ta" ? "கடந்த தேதியைத் தேர்ந்தெடுக்க முடியாது." : "Please choose today or a future date.";
    return;
  }
  const key = `${document.querySelector("#doctor-select").value}|${dateInput.value}`;
  const booked = new Set([formatHour(10 * 60), formatHour(11 * 60 + 30), ...(sampleBookings[key] || [])]);
  if (booked.has(selectedSlot)) {
    renderSlots();
    document.querySelector("#availability-note").textContent = bookingCopy[language].slotTaken;
    return;
  }
  sampleBookings[key] = [...(sampleBookings[key] || []), selectedSlot];
  const token = uniqueToken(doctor);
  const appointment = {
    id: `MT-${Date.now()}-${token}`,
    patientName,
    doctorId: document.querySelector("#doctor-select").value,
    doctorName: doctor.name,
    specialization: doctor.specialty,
    appointmentDate: dateInput.value,
    appointmentTime: selectedSlot,
    slotDurationMinutes: doctor.duration,
    tokenNumber: token,
    bookingStatus: "Confirmed",
    doctorArrivalStatus: doctor.status,
    bookedAt: new Date().toISOString()
  };
  if (!saveBookings(appointment)) {
    sampleBookings[key] = (sampleBookings[key] || []).filter((time) => time !== selectedSlot);
    sampleTokens = sampleTokens.filter((savedToken) => savedToken !== token);
    document.querySelector("#availability-note").textContent = language === "ta" ? "முன்பதிவை இந்த உலாவியில் சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்." : "This browser could not save the booking. Please try again.";
    return;
  }
  window.location.href = "booking-receipt.html";
});

loadBookings();
loadDoctorStatuses();
try {
  const profile = JSON.parse(localStorage.getItem("meditoken.patientProfile.v1") || "null");
  if (profile?.name) document.querySelector("#patient-name").value = profile.name;
} catch { /* Keep the sample patient name. */ }
const today = new Date();
dateInput.min = localDateKey(today);
dateInput.value = localDateKey(availableDateFor(currentDoctor(), today));
translate("en");
