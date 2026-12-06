const translations = {
  en: {
    languageLabel: "Language", eyebrow: "A simpler hospital visit starts here", title: 'Care, without<br /><span>the wait.</span>',
    tagline: "Your health matters. Your time does too.", description: "Book your visit, keep an eye on your token, and spend less time wondering what comes next.",
    bookButton: 'Book an appointment <span aria-hidden="true">→</span>', trackButton: '<span class="button-icon" aria-hidden="true">◷</span> Track my token',
    trust: "Simple to use. Here when you need us.", clinic: "YOUR CLINIC", visitReady: "Visit made easier", visitReadySub: "One step at a time",
    welcomeKicker: "WELCOME TO MEDITOKEN", welcomeTitle: "How can we help you today?", welcomeSub: "Choose an option to get started.",
    patientTitle: "Patient Login", patientSub: "Book a visit or check your place in line", staffTitle: "Receptionist Login", staffSub: "Sign in to manage today’s queue",
    sampleNote: "This is a sample home page. Sign-in and booking will be available soon.", footerText: "A little more care in every visit."
  },
  ta: {
    languageLabel: "மொழி", eyebrow: "எளிய மருத்துவமனை பயணம் இங்கே தொடங்குகிறது", title: 'காத்திருப்பு<br /><span>இல்லா கவனிப்பு.</span>',
    tagline: "உங்கள் ஆரோக்கியமும் நேரமும் முக்கியம்.", description: "உங்கள் வருகையை முன்பதிவு செய்து, டோக்கனைப் பார்த்து, அடுத்தது என்ன என்று கவலைப்படாமல் இருங்கள்.",
    bookButton: 'சந்திப்பை முன்பதிவு செய்க <span aria-hidden="true">→</span>', trackButton: '<span class="button-icon" aria-hidden="true">◷</span> என் டோக்கனைப் பார்க்க',
    trust: "பயன்படுத்த எளிது. உங்களுக்காக எப்போதும்.", clinic: "உங்கள் மருத்துவமனை", visitReady: "எளிதான மருத்துவ வருகை", visitReadySub: "ஒவ்வொரு படியாக",
    welcomeKicker: "MEDITOKEN-க்கு வரவேற்கிறோம்", welcomeTitle: "இன்று நாங்கள் எப்படி உதவலாம்?", welcomeSub: "தொடங்க ஒரு விருப்பத்தைத் தேர்ந்தெடுக்கவும்.",
    patientTitle: "நோயாளி உள்நுழைவு", patientSub: "வருகையை முன்பதிவு செய்யவும் அல்லது வரிசையைப் பார்க்கவும்", staffTitle: "வரவேற்பாளர் உள்நுழைவு", staffSub: "இன்றைய வரிசையை நிர்வகிக்க உள்நுழைக",
    sampleNote: "இது ஒரு மாதிரி முகப்புப் பக்கம். உள்நுழைவும் முன்பதிவும் விரைவில் கிடைக்கும்.", footerText: "ஒவ்வொரு வருகையிலும் இன்னும் கொஞ்சம் அக்கறை."
  }
};

function setLanguage(language) {
  const dictionary = translations[language] || translations.en;
  document.documentElement.lang = language;
  document.body.dataset.language = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

