const authText = {
  en: {
    home:"Home",language:"Language",patientKicker:"PATIENT ACCESS",patientLogin:"Patient Login",patientIntro:"Sign in with your mobile number to continue to your care.",mobile:"Mobile number",mobileHint:"Enter your 10-digit mobile number.",sendOtp:"Send OTP",otp:"Enter OTP",otpHint:"Enter the 6-digit code shown below.",demoOtp:"Demo OTP:",verifyOtp:"Verify OTP",firstTime:"First-time patient?",register:"Register here",patientLoginSuccess:"Mobile number verified. Taking you to your dashboard…",invalidMobile:"Enter a valid 10-digit mobile number.",invalidOtp:"That OTP doesn’t match. For this demo, use 123456.",registrationKicker:"PATIENT DETAILS",registrationTitle:"Create your patient profile",registrationIntro:"Add your details to get started with MediToken.",patientName:"Patient name",age:"Age",gender:"Gender",selectGender:"Select gender",female:"Female",male:"Male",other:"Other",street:"Street address",area:"Area",city:"City",pincode:"Pincode",emergencyHeading:"OPTIONAL EMERGENCY CONTACT",emergencyContact:"Emergency contact number",registerButton:"Register",registrationSuccess:"Registration saved. Taking you to your dashboard…",receptionKicker:"RECEPTION DESK",receptionLogin:"Receptionist Login",receptionIntro:"Sign in with your desk account to manage the hospital queue.",email:"Email address",password:"Password",loginButton:"Login",demoCredentials:"Demo credentials",demoEmail:"Email: receptionist@meditoken.demo",demoPassword:"Password: demo1234",receptionSuccess:"Demo sign-in successful. Opening the receptionist dashboard…",invalidCredentials:"Those demo credentials don’t match. Check the sample details above.",footer:"A little more care in every visit.",requiredHint:"Fields marked required must be completed.",mobilePlaceholder:"98765 43210",namePlaceholder:"Enter full name",streetPlaceholder:"House number and street",areaPlaceholder:"Area or neighborhood",cityPlaceholder:"City",pincodePlaceholder:"6-digit pincode",emergencyPlaceholder:"Optional mobile number",emailPlaceholder:"receptionist@example.com",passwordPlaceholder:"Enter password"
  },
  ta: {
    home:"முகப்பு",language:"மொழி",patientKicker:"நோயாளர் அணுகல்",patientLogin:"நோயாளர் உள்நுழைவு",patientIntro:"தொடர உங்கள் கைபேசி எண்ணைப் பயன்படுத்தி உள்நுழையவும்.",mobile:"கைபேசி எண்",mobileHint:"10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.",sendOtp:"OTP அனுப்பு",otp:"OTP-ஐ உள்ளிடவும்",otpHint:"கீழே காட்டப்படும் 6 இலக்க எண்ணை உள்ளிடவும்.",demoOtp:"மாதிரி OTP:",verifyOtp:"OTP சரிபார்",firstTime:"முதல் முறை வருகிறீர்களா?",register:"இங்கே பதிவு செய்யவும்",patientLoginSuccess:"கைபேசி எண் சரிபார்க்கப்பட்டது. டாஷ்போர்டுக்குச் செல்கிறது…",invalidMobile:"சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.",invalidOtp:"OTP பொருந்தவில்லை. மாதிரிக்காக 123456 பயன்படுத்தவும்.",registrationKicker:"நோயாளர் விவரங்கள்",registrationTitle:"நோயாளர் சுயவிவரத்தை உருவாக்கவும்",registrationIntro:"MediToken தொடங்க உங்கள் விவரங்களைச் சேர்க்கவும்.",patientName:"நோயாளியின் பெயர்",age:"வயது",gender:"பாலினம்",selectGender:"பாலினத்தைத் தேர்வு செய்க",female:"பெண்",male:"ஆண்",other:"மற்றவை",street:"தெரு முகவரி",area:"பகுதி",city:"நகரம்",pincode:"அஞ்சல் குறியீடு",emergencyHeading:"விருப்ப அவசர தொடர்பு",emergencyContact:"அவசர தொடர்பு எண்",registerButton:"பதிவு செய்க",registrationSuccess:"பதிவு சேமிக்கப்பட்டது. டாஷ்போர்டுக்குச் செல்கிறது…",receptionKicker:"வரவேற்பு மேசை",receptionLogin:"வரவேற்பாளர் உள்நுழைவு",receptionIntro:"மருத்துவமனை வரிசையை நிர்வகிக்க மேசை கணக்கில் உள்நுழையவும்.",email:"மின்னஞ்சல் முகவரி",password:"கடவுச்சொல்",loginButton:"உள்நுழைவு",demoCredentials:"மாதிரி உள்நுழைவு விவரங்கள்",demoEmail:"மின்னஞ்சல்: receptionist@meditoken.demo",demoPassword:"கடவுச்சொல்: demo1234",receptionSuccess:"மாதிரி உள்நுழைவு வெற்றிகரமானது. வரவேற்பாளர் டாஷ்போர்டைத் திறக்கிறது…",invalidCredentials:"மாதிரி உள்நுழைவு விவரங்கள் பொருந்தவில்லை. மேலே உள்ள விவரங்களைப் பார்க்கவும்.",footer:"ஒவ்வொரு வருகையிலும் இன்னும் கொஞ்சம் அக்கறை.",requiredHint:"தேவையான புலங்களை நிரப்பவும்.",mobilePlaceholder:"98765 43210",namePlaceholder:"முழுப் பெயரை உள்ளிடவும்",streetPlaceholder:"வீட்டு எண் மற்றும் தெரு",areaPlaceholder:"பகுதி அல்லது குடியிருப்பு",cityPlaceholder:"நகரம்",pincodePlaceholder:"6 இலக்க அஞ்சல் குறியீடு",emergencyPlaceholder:"விருப்ப கைபேசி எண்",emailPlaceholder:"receptionist@example.com",passwordPlaceholder:"கடவுச்சொல்லை உள்ளிடவும்"
  }
};

let authLanguage = "en";
const page = document.body.dataset.authPage;

function setAuthLanguage(language) {
  authLanguage = authText[language] ? language : "en";
  document.documentElement.lang = authLanguage;
  document.body.dataset.language = authLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = authText[authLanguage][element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.querySelectorAll("[data-placeholder-i18n]").forEach((element) => {
    const value = authText[authLanguage][element.dataset.placeholderI18n];
    if (value) element.placeholder = value;
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    const active = button.dataset.language === authLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setAuthLanguage(button.dataset.language));
});

function setMessage(message, isError = false) {
  const target = document.querySelector("#auth-message");
  target.textContent = message;
  target.classList.toggle("error", isError);
}

function saveDemoSession(role, identifier) {
  try {
    localStorage.setItem("meditoken.demoSession.v1", JSON.stringify({ role, identifier, authenticatedAt: new Date().toISOString() }));
  } catch {
    // Authentication remains a local demo flow when storage is unavailable.
  }
}

if (page === "patient-login") {
  const mobileInput = document.querySelector("#mobile-number");
  const otpPanel = document.querySelector("#otp-panel");
  document.querySelector("#send-otp").addEventListener("click", () => {
    if (!/^\d{10}$/.test(mobileInput.value.trim())) {
      mobileInput.setCustomValidity(authText[authLanguage].invalidMobile);
      mobileInput.reportValidity();
      mobileInput.setCustomValidity("");
      return;
    }
    otpPanel.hidden = false;
    document.querySelector("#otp-demo-code").textContent = "123456";
    document.querySelector("#otp-number-display").textContent = mobileInput.value.trim();
    document.querySelector("#otp-code").focus();
  });
  document.querySelector("#verify-otp").addEventListener("click", () => {
    const codeInput = document.querySelector("#otp-code");
    if (codeInput.value.trim() !== "123456") {
      setMessage(authText[authLanguage].invalidOtp, true);
      codeInput.focus();
      return;
    }
    saveDemoSession("patient", mobileInput.value.trim());
    setMessage(authText[authLanguage].patientLoginSuccess);
    window.setTimeout(() => { window.location.href = "patient-dashboard.html"; }, 500);
  });
}

if (page === "patient-registration") {
  document.querySelector("#registration-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const profile = Object.fromEntries(new FormData(form).entries());
    profile.registeredAt = new Date().toISOString();
    try {
      localStorage.setItem("meditoken.patientProfile.v1", JSON.stringify(profile));
      saveDemoSession("patient", profile.mobile);
    } catch {
      setMessage(authLanguage === "ta" ? "விவரங்களை இந்த உலாவியில் சேமிக்க முடியவில்லை." : "This browser could not save the registration details.", true);
      return;
    }
    setMessage(authText[authLanguage].registrationSuccess);
    window.setTimeout(() => { window.location.href = "patient-dashboard.html"; }, 500);
  });
}

if (page === "receptionist-login") {
  document.querySelector("#reception-login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#reception-email").value.trim().toLowerCase();
    const password = document.querySelector("#reception-password").value;
    if (email !== "receptionist@meditoken.demo" || password !== "demo1234") {
      setMessage(authText[authLanguage].invalidCredentials, true);
      return;
    }
    saveDemoSession("receptionist", email);
    setMessage(authText[authLanguage].receptionSuccess);
    window.setTimeout(() => { window.location.href = "receptionist-dashboard.html"; }, 500);
  });
}

setAuthLanguage("en");
