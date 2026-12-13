const form = document.getElementById("signupForm");
const steps = Array.from(document.querySelectorAll(".form-step"));
const stepLabels = Array.from(document.querySelectorAll("[data-step-label]"));
const progressBar = document.getElementById("progressBar");
const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");
const passwordInput = document.getElementById("password");
const passwordToggle = document.querySelector(".password-toggle");
const languageButton = document.getElementById("languageButton");

let currentStep = 1;

function showStep(step) {
  currentStep = step;

  steps.forEach((section) => {
    section.classList.toggle("active", Number(section.dataset.step) === step);
  });

  stepLabels.forEach((label) => {
    label.classList.toggle("active", Number(label.dataset.stepLabel) <= step);
  });

  progressBar.style.width = `${step * (100 / steps.length)}%`;
  backButton.hidden = step === 1;

  const language = document.documentElement.lang === "en" ? "en" : "ar";
  const copy = translations[language];
  const nextLabel = nextButton.querySelector("span");
  nextLabel.textContent = step === steps.length ? copy.finish : copy.next;
  backButton.textContent = copy.back;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setError(inputId, errorKey) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(`${inputId}Error`);

  if (input) {
    input.classList.toggle("invalid", Boolean(errorKey));
  }
  if (error) {
    if (errorKey) {
      error.dataset.errorKey = errorKey;
      error.textContent = getErrorTranslation(errorKey);
    } else {
      delete error.dataset.errorKey;
      error.textContent = "";
    }
  }
}

function getErrorTranslation(errorKey) {
  const language = document.documentElement.lang === "en" ? "en" : "ar";
  return translations[language].errors[errorKey] || "";
}

function translateVisibleErrors() {
  document.querySelectorAll("[data-error-key]").forEach((error) => {
    error.textContent = getErrorTranslation(error.dataset.errorKey);
  });
}

function validateStep(step) {
  let valid = true;
  const isArabic = document.documentElement.lang !== "en";

  if (step === 1) {
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    if (fullName.value.trim().length < 2) {
      setError("fullName", "fullNameRequired");
      valid = false;
    } else {
      setError("fullName", "");
    }

    if (!email.validity.valid) {
      setError("email", "emailInvalid");
      valid = false;
    } else {
      setError("email", "");
    }

    if (password.value.length < 8) {
      setError("password", "passwordTooShort");
      valid = false;
    } else {
      setError("password", "");
    }
  }

  if (step === 2) {
    ["educationLevel", "academicStage", "major"].forEach((id) => {
      const input = document.getElementById(id);
      if (!input.value.trim()) {
        setError(id, "fieldRequired");
        valid = false;
      } else {
        setError(id, "");
      }
    });
  }

  if (step === 3) {
    const terms = document.getElementById("terms");
    const termsError = document.getElementById("termsError");
    if (!terms.checked) {
      termsError.dataset.errorKey = "termsRequired";
      termsError.textContent = getErrorTranslation("termsRequired");
      terms.focus();
      valid = false;
    } else {
      delete termsError.dataset.errorKey;
      termsError.textContent = "";
    }
  }

  return valid;
}

nextButton.addEventListener("click", () => {
  if (!validateStep(currentStep)) return;

  if (currentStep < steps.length) {
    showStep(currentStep + 1);
  } else {
    nextButton.disabled = true;
    nextButton.querySelector("span").textContent = "تم إنشاء الحساب";
  }
});

backButton.addEventListener("click", () => {
  if (currentStep > 1) showStep(currentStep - 1);
});

passwordToggle.addEventListener("click", () => {
  const isVisible = passwordInput.type === "text";
  const isArabic = document.documentElement.lang !== "en";
  passwordInput.type = isVisible ? "password" : "text";
  passwordToggle.setAttribute("aria-pressed", String(!isVisible));
  passwordToggle.setAttribute(
    "aria-label",
    isVisible
      ? (isArabic ? "إظهار كلمة المرور" : "Show password")
      : (isArabic ? "إخفاء كلمة المرور" : "Hide password")
  );
});

languageButton.addEventListener("click", () => {
  const isArabic = document.documentElement.lang === "ar";
  const language = isArabic ? "en" : "ar";

  setLanguage(language);
});

const translations = {
  ar: {
    title: "انضم إلى صُـم",
    pageTitle: "أنشئ حسابك الشخصي",
    eyebrow: "ابدأ رحلتك التعليمية",
    subtitle: "أكمل بياناتك لنقترح عليك الفرص الأنسب لمستقبلك.",
    language: "العربية",
    languageAria: "تغيير اللغة",
    step1: "بيانات الحساب",
    step2: "الملف الدراسي",
    step3: "اهتماماتك",
    loginCopy: "لديك حساب بالفعل؟",
    loginLink: "تسجيل الدخول",
    next: "التالي",
    back: "رجوع",
    finish: "إنشاء الحساب",
    errors: {
      fullNameRequired: "يرجى إدخال الاسم الكامل",
      emailInvalid: "يرجى إدخال بريد إلكتروني صحيح",
      passwordTooShort: "يجب أن تكون كلمة المرور 8 أحرف على الأقل",
      fieldRequired: "هذا الحقل مطلوب",
      termsRequired: "يجب الموافقة على الشروط والأحكام للمتابعة",
    },
  },
  en: {
    title: "Join Sum",
    pageTitle: "Create your account",
    eyebrow: "Start your educational journey",
    subtitle: "Complete your profile so we can suggest opportunities that fit your future.",
    language: "English",
    languageAria: "Change language",
    step1: "Account details",
    step2: "Academic profile",
    step3: "Your interests",
    loginCopy: "Already have an account?",
    loginLink: "Sign in",
    next: "Next",
    back: "Back",
    finish: "Create account",
    errors: {
      fullNameRequired: "Please enter your full name",
      emailInvalid: "Please enter a valid email address",
      passwordTooShort: "Password must contain at least 8 characters",
      fieldRequired: "This field is required",
      termsRequired: "You must agree to the Terms and Conditions to continue",
    },
  },
};

function setLanguage(language) {
  const isArabic = language === "ar";
  const copy = translations[language];

  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = copy.title;

  languageButton.querySelector("span").textContent = copy.language;
  languageButton.setAttribute("aria-label", copy.languageAria);
  document.querySelector(".eyebrow").textContent = copy.eyebrow;
  document.querySelector("h1").textContent = copy.pageTitle;
  document.querySelector(".subtitle").textContent = copy.subtitle;

  stepLabels[0].textContent = copy.step1;
  stepLabels[1].textContent = copy.step2;
  stepLabels[2].textContent = copy.step3;

  const loginCopy = document.querySelector(".login-copy");
  const loginLink = loginCopy.querySelector("a");
  loginCopy.childNodes[0].textContent = `${copy.loginCopy} `;
  loginLink.textContent = copy.loginLink;

  nextButton.querySelector("span").textContent =
    currentStep === steps.length ? copy.finish : copy.next;
  backButton.textContent = copy.back;

  const labelTranslations = {
    ar: {
      fullName: "الاسم الكامل",
      fullNamePlaceholder: "مثال: سارة محمد",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      passwordPlaceholder: "8 أحرف على الأقل",
      phone: "رقم الهاتف",
      phonePlaceholder: "+20 000 000 0000",
      educationLevel: "المستوى التعليمي",
      academicStage: "المرحلة الدراسية",
      major: "التخصص أو مجال الدراسة",
      majorPlaceholder: "مثال: هندسة البرمجيات",
      languages: "اللغات التي تتحدثها",
      interests: "ما مجالات الاهتمام لديك؟",
      skills: "مهاراتك",
      skillsPlaceholder: "مثال: البرمجة، التحليل، البحث",
      experience: "خبرتك",
      experiencePlaceholder: "مثال: تدريب صيفي أو تطوع",
      terms: "أوافق على",
      termsAnd: "و",
      termsLink: "الشروط والأحكام",
      privacyLink: "سياسة الخصوصية",
    },
    en: {
      fullName: "Full name",
      fullNamePlaceholder: "e.g. Sarah Mohamed",
      email: "Email address",
      password: "Password",
      passwordPlaceholder: "At least 8 characters",
      phone: "Phone number",
      phonePlaceholder: "+20 000 000 0000",
      educationLevel: "Education level",
      academicStage: "Academic stage",
      major: "Field of study",
      majorPlaceholder: "e.g. Software Engineering",
      languages: "Languages you speak",
      interests: "What are you interested in?",
      skills: "Skills",
      skillsPlaceholder: "e.g. Programming, analysis, research",
      experience: "Experience",
      experiencePlaceholder: "e.g. Internship or volunteering",
      terms: "I agree to the",
      termsAnd: "and",
      termsLink: "Terms and Conditions",
      privacyLink: "Privacy Policy",
    },
  }[language];

  document.querySelector('label[for="fullName"]').textContent = labelTranslations.fullName;
  document.querySelector('label[for="email"]').textContent = labelTranslations.email;
  document.querySelector('label[for="password"]').textContent = labelTranslations.password;
  document.querySelector('label[for="phone"]').innerHTML =
    `${labelTranslations.phone} <span class="optional">(optional)</span>`;
  document.querySelector('label[for="educationLevel"]').textContent = labelTranslations.educationLevel;
  document.querySelector('label[for="academicStage"]').textContent = labelTranslations.academicStage;
  document.querySelector('label[for="major"]').textContent = labelTranslations.major;
  document.querySelector('label[for="skills"]').innerHTML =
    `${labelTranslations.skills} <span class="optional">(optional)</span>`;
  document.querySelector('label[for="experience"]').innerHTML =
    `${labelTranslations.experience} <span class="optional">(optional)</span>`;

  document.querySelector("#fullName").placeholder = labelTranslations.fullNamePlaceholder;
  document.querySelector("#email").placeholder = "name@example.com";
  document.querySelector("#password").placeholder = labelTranslations.passwordPlaceholder;
  document.querySelector("#phone").placeholder = labelTranslations.phonePlaceholder;
  document.querySelector("#major").placeholder = labelTranslations.majorPlaceholder;
  document.querySelector("#skills").placeholder = labelTranslations.skillsPlaceholder;
  document.querySelector("#experience").placeholder = labelTranslations.experiencePlaceholder;

  document.querySelector("#languages").closest("fieldset").querySelector("legend").textContent =
    labelTranslations.languages;
  document.querySelector(".interests-field legend").innerHTML =
    `${labelTranslations.interests} <span class="optional">${isArabic ? "اختر ما يناسبك" : "Choose what fits you"}</span>`;

  const terms = document.querySelector(".terms");
  const termsLinks = terms.querySelectorAll("a");
  terms.childNodes[terms.childNodes.length - 1].textContent =
    ` ${labelTranslations.termsAnd} `;
  termsLinks[0].textContent = labelTranslations.termsLink;
  termsLinks[1].text = labelTranslations.privacyLink;

  const termsText = terms.querySelector("span:last-child");
  termsText.innerHTML =
    `${labelTranslations.terms} <a href="#">${labelTranslations.termsLink}</a> ${labelTranslations.termsAnd} <a href="#">${labelTranslations.privacyLink}</a>`;

  const educationOptions = isArabic
    ? ["اختر المستوى", "ثانوي", "بكالوريوس", "ماجستير", "دكتوراه", "دبلوم أو شهادة"]
    : ["Select level", "High school", "Bachelor's", "Master's", "PhD", "Diploma or certificate"];
  const stageOptions = isArabic
    ? ["اختر المرحلة", "السنة الأولى", "السنة الثانية", "السنة الثالثة", "السنة الرابعة", "خريج حديث", "دراسات العليا"]
    : ["Select stage", "First year", "Second year", "Third year", "Fourth year", "Recent graduate", "Postgraduate"];

  [...document.querySelectorAll("#educationLevel option")].forEach((option, index) => {
    option.textContent = educationOptions[index];
  });
  [...document.querySelectorAll("#academicStage option")].forEach((option, index) => {
    option.textContent = stageOptions[index];
  });

  const languageLabels = isArabic
    ? ["العربية", "الإنجليزية", "الفرنسية", "الألمانية", "التركية", "أخرى"]
    : ["Arabic", "English", "French", "German", "Turkish", "Other"];
  [...document.querySelectorAll('#languages .chip span')].forEach((label, index) => {
    label.textContent = languageLabels[index];
  });

  const interestLabels = isArabic
    ? ["البرمجة", "العلوم", "الأعمال", "التصميم", "التسويق", "الطب", "الفنون", "القانون"]
    : ["Programming", "Science", "Business", "Design", "Marketing", "Medicine", "Arts", "Law"];
  [...document.querySelectorAll(".interests-field .chip span")].forEach((label, index) => {
    label.textContent = interestLabels[index];
  });

  [...document.querySelectorAll(".optional")].forEach((label) => {
    if (label.textContent.includes("اختياري") || label.textContent.includes("optional")) {
      label.textContent = isArabic ? "(اختياري)" : "(optional)";
    }
  });

  passwordToggle.setAttribute(
    "aria-label",
    isArabic
      ? (passwordInput.type === "text" ? "إخفاء كلمة المرور" : "إظهار كلمة المرور")
      : (passwordInput.type === "text" ? "Hide password" : "Show password")
  );

  translateVisibleErrors();
}

form.addEventListener("submit", (event) => event.preventDefault());
