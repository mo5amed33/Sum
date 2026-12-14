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

function initChoiceChips() {
  document.querySelectorAll("[data-choice-for]").forEach((group) => {
    const inputId = group.dataset.choiceFor;
    const input = document.getElementById(inputId);

    group.querySelectorAll(".choice-chip").forEach((chip) => {
      const selected = chip.dataset.value === input.value;
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
      chip.addEventListener("click", () => {
        group.querySelectorAll(".choice-chip").forEach((item) => {
          item.classList.remove("active");
          item.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
        input.value = chip.dataset.value;
        setError(inputId, "");
      });
    });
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

initChoiceChips();

nextButton.addEventListener("click", () => {
  if (!validateStep(currentStep)) return;

  if (currentStep < steps.length) {
    showStep(currentStep + 1);
  } else {
    const selectedLanguages = Array.from(
      document.querySelectorAll('input[name="languages"]:checked')
    ).map((input) => input.value);
    const selectedInterests = Array.from(
      document.querySelectorAll('input[name="interests"]:checked')
    ).map((input) => input.value);

    const fullName = document.getElementById("fullName").value.trim();
    const major = document.getElementById("major").value.trim();
    const majorKey = findMajorKey(major);
    const fullNameTranslations = getNameTranslations(fullName);
    const profile = {
      fullName,
      fullNameTranslations,
      fullNameArabic: fullNameTranslations.ar,
      fullNameEnglish: fullNameTranslations.en,
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      educationLevel: document.getElementById("educationLevel").value,
      academicStage: document.getElementById("academicStage").value,
      major,
      majorKey,
      majorTranslations: majorKey
        ? {
            ar: translations.ar.majors[majorKey],
            en: translations.en.majors[majorKey],
          }
        : { ar: major, en: major },
      languages: selectedLanguages,
      interests: selectedInterests,
      skills: document.getElementById("skills").value.trim(),
      experience: document.getElementById("experience").value.trim(),
      language: document.documentElement.lang === "en" ? "en" : "ar",
    };

    localStorage.setItem("sum_student_profile", JSON.stringify(profile));
    window.location.href = "dashboard.html";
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
    majors: {
      softwareEngineering: "هندسة البرمجيات",
      computerScience: "علوم الحاسوب",
      informationTechnology: "تقنية المعلومات",
      dataScience: "علم البيانات",
      cybersecurity: "الأمن السيبراني",
      engineering: "الهندسة",
      medicine: "الطب",
      businessAdministration: "إدارة الأعمال",
      marketing: "التسويق",
      design: "التصميم",
      law: "القانون",
      biology: "علم الأحياء",
      physics: "الفيزياء",
      mathematics: "الرياضيات",
      economics: "الاقتصاد",
      architecture: "العمارة",
      psychology: "علم النفس",
      nursing: "التمريض",
      pharmacy: "الصيدلة",
      accounting: "المحاسبة",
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
    majors: {
      softwareEngineering: "Software Engineering",
      computerScience: "Computer Science",
      informationTechnology: "Information Technology",
      dataScience: "Data Science",
      cybersecurity: "Cybersecurity",
      engineering: "Engineering",
      medicine: "Medicine",
      businessAdministration: "Business Administration",
      marketing: "Marketing",
      design: "Design",
      law: "Law",
      biology: "Biology",
      physics: "Physics",
      mathematics: "Mathematics",
      economics: "Economics",
      architecture: "Architecture",
      psychology: "Psychology",
      nursing: "Nursing",
      pharmacy: "Pharmacy",
      accounting: "Accounting",
    },
  },
};

const majorAliases = {
  softwareEngineering: ["software engineering", "هندسة البرمجيات"],
  computerScience: ["computer science", "علوم الحاسوب", "علوم الكمبيوتر"],
  informationTechnology: ["information technology", "تقنية المعلومات", "تكنولوجيا المعلومات"],
  dataScience: ["data science", "علم البيانات"],
  cybersecurity: ["cybersecurity", "cyber security", "الأمن السيبراني", "الأمن الإلكتروني"],
  engineering: ["engineering", "الهندسة"],
  medicine: ["medicine", "الطب", "الطب البشري"],
  businessAdministration: ["business administration", "إدارة الأعمال", "ادارة الاعمال"],
  marketing: ["marketing", "التسويق"],
  design: ["design", "التصميم"],
  law: ["law", "القانون"],
  biology: ["biology", "علم الأحياء", "الأحياء"],
  physics: ["physics", "الفيزياء"],
  mathematics: ["mathematics", "math", "الرياضيات"],
  economics: ["economics", "الاقتصاد"],
  architecture: ["architecture", "العمارة", "الهندسة المعمارية"],
  psychology: ["psychology", "علم النفس"],
  nursing: ["nursing", "التمريض"],
  pharmacy: ["pharmacy", "الصيدلة"],
  accounting: ["accounting", "المحاسبة"],
};

function normalizeText(value) {
  return value.trim().toLowerCase().replace(/[ًٌٍَُِّْـ]/g, "").replace(/\s+/g, " ");
}

function findMajorKey(major) {
  const normalizedMajor = normalizeText(major);
  return Object.entries(majorAliases).find(([, aliases]) =>
    aliases.some((alias) => normalizeText(alias) === normalizedMajor)
  )?.[0] || "";
}

function transliterateArabicToEnglish(value) {
  const letters = {
    ا: "a", أ: "a", إ: "i", آ: "aa", ب: "b", ت: "t", ث: "th", ج: "g",
    ح: "h", خ: "kh", د: "d", ذ: "dh", ر: "r", ز: "z", س: "s", ش: "sh",
    ص: "s", ض: "d", ط: "t", ظ: "z", ع: "a", غ: "gh", ف: "f", ق: "q",
    ك: "k", ل: "l", م: "m", ن: "n", ه: "h", و: "w", ي: "y", ى: "a",
    ة: "a", ء: "", ئ: "y", ؤ: "w",
  };
  const knownNames = {
    محمد: "Mohamed",
    أحمد: "Ahmed",
    محمود: "Mahmoud",
    سارة: "Sarah",
    علي: "Ali",
    يوسف: "Youssef",
    عمر: "Omar",
    مريم: "Maryam",
    نور: "Nour",
    فاطمة: "Fatima",
    منى: "Mona",
    خالد: "Khaled",
    مصطفى: "Mostafa",
    هبة: "Heba",
    آية: "Aya",
    إبراهيم: "Ibrahim",
    عبدالله: "Abdullah",
    ريم: "Reem",
    سلمى: "Salma",
  };
  return value.split(/(\s+)/).map((part) => {
    const normalized = part.replace(/[ًٌٍَُِّْـ]/g, "");
    if (knownNames[normalized]) return knownNames[normalized];
    return normalized.split("").map((letter) => letters[letter] ?? letter).join("");
  }).join("");
}

function transliterateEnglishToArabic(value) {
  const knownNames = {
    mohamed: "محمد",
    mohammed: "محمد",
    ahmed: "أحمد",
    mahmoud: "محمود",
    sarah: "سارة",
    sara: "سارة",
    ali: "علي",
    youssef: "يوسف",
    yusuf: "يوسف",
    omar: "عمر",
    maryam: "مريم",
    mariam: "مريم",
    nour: "نور",
    noor: "نور",
    fatima: "فاطمة",
    mona: "منى",
    khaled: "خالد",
    mustafa: "مصطفى",
    heba: "هبة",
    aya: "آية",
    ibrahim: "إبراهيم",
    abdullah: "عبدالله",
    reem: "ريم",
    salma: "سلمى",
  };
  const pairs = [
    ["sh", "ش"], ["kh", "خ"], ["gh", "غ"], ["th", "ث"], ["dh", "ذ"],
    ["ch", "تش"], ["ph", "ف"],
  ];
  let result = value.toLowerCase().split(/(\s+)/).map((part) => {
    if (knownNames[part]) return knownNames[part];
    let word = part;
    pairs.forEach(([latin, arabic]) => {
      word = word.replaceAll(latin, arabic);
    });
    return word;
  }).join("");
  const letters = {
    a: "ا", b: "ب", c: "ك", d: "د", e: "ي", f: "ف", g: "ج", h: "ه",
    i: "ي", j: "ج", k: "ك", l: "ل", m: "م", n: "ن", o: "و", p: "ب",
    q: "ق", r: "ر", s: "س", t: "ت", u: "و", v: "ف", w: "و", x: "كس",
    y: "ي", z: "ز",
  };
  return result.split("").map((letter) => letters[letter] ?? letter).join("");
}

function getNameTranslations(name) {
  const hasArabic = /[\u0600-\u06ff]/.test(name);
  return hasArabic
    ? { ar: name, en: transliterateArabicToEnglish(name) }
    : { ar: transliterateEnglishToArabic(name), en: name };
}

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
  const majorInput = document.querySelector("#major");
  const majorKey = findMajorKey(majorInput.value);
  if (majorKey) {
    majorInput.value = copy.majors[majorKey];
  }
  document.querySelector("#skills").placeholder = labelTranslations.skillsPlaceholder;
  document.querySelector("#experience").placeholder = labelTranslations.experiencePlaceholder;

  document.querySelector("#languages").closest("fieldset").querySelector("legend").textContent =
    labelTranslations.languages;
  document.querySelector(".interests-field legend").innerHTML =
    `${labelTranslations.interests} <span class="optional">${isArabic ? "اختر ما يناسبك" : "Choose what fits you"}</span>`;

  const terms = document.querySelector(".terms");
  const termsText = terms.querySelector("span:last-child");
  termsText.innerHTML =
    `${labelTranslations.terms} <a href="#">${labelTranslations.termsLink}</a> ${labelTranslations.termsAnd} <a href="#">${labelTranslations.privacyLink}</a>`;

  const choiceLabels = isArabic
    ? {
        educationLevel: ["ثانوي", "بكالوريوس", "ماجستير", "دكتوراه", "دبلوم أو شهادة"],
        academicStage: ["السنة الأولى", "السنة الثانية", "السنة الثالثة", "السنة الرابعة", "خريج حديث", "دراسات العليا"],
      }
    : {
        educationLevel: ["High school", "Bachelor's", "Master's", "PhD", "Diploma or certificate"],
        academicStage: ["First year", "Second year", "Third year", "Fourth year", "Recent graduate", "Postgraduate"],
      };
  const choiceValues = choiceLabels;

  Object.entries(choiceLabels).forEach(([inputId, labels]) => {
    const group = document.querySelector(`[data-choice-for="${inputId}"]`);
    const input = document.getElementById(inputId);
    group.setAttribute("aria-label", labelTranslations[inputId]);
    const previousValue = input.value;
    const selectedIndex = Array.from(group.querySelectorAll(".choice-chip"))
      .findIndex((chip) => chip.dataset.value === previousValue);

    group.querySelectorAll(".choice-chip").forEach((chip, index) => {
      chip.textContent = labels[index];
      chip.dataset.value = choiceValues[inputId][index];
      const selected = index === selectedIndex;
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });

    input.value = selectedIndex < 0 ? "" : choiceValues[inputId][selectedIndex];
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
