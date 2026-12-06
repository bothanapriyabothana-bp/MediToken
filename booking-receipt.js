const translations = {
  en: {sample:"Sample receipt",eyebrow:"BOOKING COMPLETE",title:"Your appointment is confirmed",intro:"Keep this receipt for your visit. We look forward to seeing you.",receipt:"APPOINTMENT RECEIPT",status:"Booking status",confirmed:"Confirmed",patient:"Patient name",doctor:"Doctor",specialty:"Specialization",specialtyValue:"General Medicine",date:"Appointment date",dateValue:"Monday, 7 December 2026",time:"Appointment time",tokenLabel:"YOUR TOKEN NUMBER",arrive:"Please arrive 10 minutes before your appointment.",reference:"Booking reference",disclaimer:"This is a sample receipt. Appointment details are for demonstration only.",print:"Download / Print Receipt",dashboard:"Go to Patient Dashboard",footer:"A little more care in every visit."},
  ta: {sample:"மாதிரி ரசீது",eyebrow:"முன்பதிவு நிறைவு",title:"உங்கள் சந்திப்பு உறுதிசெய்யப்பட்டது",intro:"உங்கள் வருகைக்காக இந்த ரசீதை வைத்துக்கொள்ளவும். உங்களைச் சந்திக்க ஆவலுடன் இருக்கிறோம்.",receipt:"சந்திப்பு ரசீது",status:"முன்பதிவு நிலை",confirmed:"உறுதிசெய்யப்பட்டது",patient:"நோயாளியின் பெயர்",doctor:"மருத்துவர்",specialty:"சிறப்புப் பிரிவு",specialtyValue:"பொது மருத்துவம்",date:"சந்திப்பு தேதி",dateValue:"திங்கள், 7 டிசம்பர் 2026",time:"சந்திப்பு நேரம்",tokenLabel:"உங்கள் டோக்கன் எண்",arrive:"சந்திப்பு நேரத்திற்கு 10 நிமிடங்கள் முன்பு வரவும்.",reference:"முன்பதிவு குறிப்பு எண்",disclaimer:"இது ஒரு மாதிரி ரசீது. சந்திப்பு விவரங்கள் விளக்கத்திற்காக மட்டுமே.",print:"ரசீதைப் பதிவிறக்கு / அச்சிடு",dashboard:"நோயாளர் டாஷ்போர்டுக்குச் செல்க",footer:"ஒவ்வொரு வருகையிலும் இன்னும் கொஞ்சம் அக்கறை."}
};

document.querySelector("#print-receipt").addEventListener("click", () => window.print());

function getSavedAppointment() {
  try {
    return JSON.parse(localStorage.getItem("meditoken.currentAppointment.v1") || "null");
  } catch {
    return null;
  }
}

function renderSavedAppointment(language) {
  const appointment = getSavedAppointment();
  if (!appointment) return;
  document.querySelector("#receipt-patient-name").textContent = appointment.patientName || "Anitha Kumar";
  document.querySelector("#receipt-doctor-name").textContent = appointment.doctorName || "Dr. Meera Krishnan";
  const specialty = appointment.specialization || "General Medicine";
  document.querySelector("#receipt-specialization").textContent = language === "ta"
    ? ({ "General Medicine":"பொது மருத்துவம்", Cardiology:"இதயவியல்", Pediatrics:"குழந்தை மருத்துவம்" }[specialty] || specialty)
    : specialty;
  if (appointment.appointmentDate) {
    const date = new Date(`${appointment.appointmentDate}T00:00:00`);
    document.querySelector("#receipt-appointment-date").textContent = new Intl.DateTimeFormat(language === "ta" ? "ta-IN" : "en-IN", { dateStyle:"full" }).format(date);
  }
  document.querySelector("#receipt-appointment-time").textContent = appointment.appointmentTime || "9:00 AM";
  document.querySelector("#receipt-token").textContent = appointment.tokenNumber || "A-128";
  document.querySelector("#receipt-reference").textContent = appointment.id || `MT-${(appointment.appointmentDate || "2026-12-07").replaceAll("-", "")}-${appointment.tokenNumber || "A-128"}`;
  document.querySelector(".booking-status small").textContent = language === "ta"
    ? translations.ta.confirmed
    : appointment.bookingStatus || translations.en.confirmed;
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    const language = translations[button.dataset.language] ? button.dataset.language : "en";
    document.documentElement.lang = language;
    document.body.dataset.language = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = translations[language][element.dataset.i18n];
    });
    document.querySelectorAll("[data-language]").forEach((languageButton) => {
      const active = languageButton.dataset.language === language;
      languageButton.classList.toggle("is-active", active);
      languageButton.setAttribute("aria-pressed", String(active));
    });
    renderSavedAppointment(language);
  });
});

renderSavedAppointment("en");
