const profileKey = "sum_student_profile";
const opportunitiesKey = "sum_opportunities";

const translations = {
  ar: {
    title: "لوحة الطالب | Sum",
    language: "العربية",
    languageAria: "تغيير اللغة",
    welcomeEyebrow: "مرحبًا بعودتك",
    welcomePrefix: "مرحبًا",
    discover: "استكشف الفرص",
    opportunitiesEyebrow: "مساراتك التعليمية",
    opportunitiesTitle: "فرصي",
    searchPlaceholder: "ابحث عن فرصة...",
    filterLabel: "الحالة",
    allStatuses: "كل الحالات",
    interested: "مهتم",
    applied: "تم التقديم",
    accepted: "مقبول",
    probabilityLabel: "احتمال القبول",
    deadlineLabel: "الموعد النهائي",
    opportunitiesCount: "فرص",
    empty: "لا توجد فرص تطابق بحثك.",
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
    title: "Student Dashboard | Sum",
    language: "English",
    languageAria: "Change language",
    welcomeEyebrow: "Welcome back",
    welcomePrefix: "Hello",
    discover: "Discover opportunities",
    opportunitiesEyebrow: "Your learning paths",
    opportunitiesTitle: "My Opportunities",
    searchPlaceholder: "Search opportunities...",
    filterLabel: "Status",
    allStatuses: "All statuses",
    interested: "Interested",
    applied: "Applied",
    accepted: "Accepted",
    probabilityLabel: "Acceptance Probability",
    deadlineLabel: "Deadline",
    opportunitiesCount: "opportunities",
    empty: "No opportunities match your search.",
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

const statusTranslations = {
  ar: {
    Interested: "مهتم",
    Applied: "تم التقديم",
    Accepted: "مقبول",
  },
  en: {
    Interested: "Interested",
    Applied: "Applied",
    Accepted: "Accepted",
  },
};

const opportunityDefaults = [
  {
    id: 1,
    type: { ar: "منحة دولية", en: "International Scholarship" },
    title: { ar: "منحة جامعة تشالمرز للماجستير", en: "Chalmers University Master's Scholarship" },
    status: "Interested",
    probability: 82,
    deadline: "2027-03-15",
  },
  {
    id: 2,
    type: { ar: "كورسات", en: "Online Course" },
    title: { ar: "احتراف تطوير الويب من Meta", en: "Meta Front-End Developer Professional Certificate" },
    status: "Interested",
    probability: 91,
    deadline: "2027-02-28",
  },
  {
    id: 3,
    type: { ar: "تدريب", en: "Training Program" },
    title: { ar: "برنامج تدريب مهندسي البرمجيات الصيفي", en: "Summer Software Engineering Internship" },
    status: "Applied",
    probability: 68,
    deadline: "2027-01-31",
  },
  {
    id: 4,
    type: { ar: "تبادل طلابي", en: "Student Exchange" },
    title: { ar: "تبادل طلابي في جامعات الاتحاد الأوروبي", en: "Student Exchange in European Universities" },
    status: "Interested",
    probability: 74,
    deadline: "2027-04-10",
  },
  {
    id: 5,
    type: { ar: "مبادرة تعليمية", en: "Educational Initiative" },
    title: { ar: "مبادرة رواد العلوم والتكنولوجيا", en: "Future Science and Technology Leaders Initiative" },
    status: "Accepted",
    probability: 88,
    deadline: "2027-05-20",
  },
];

function getProfile() {
  try {
    return JSON.parse(localStorage.getItem(profileKey)) || {};
  } catch {
    return {};
  }
}

function getOpportunities() {
  const saved = localStorage.getItem(opportunitiesKey);
  if (saved) {
    try {
      const opportunities = JSON.parse(saved).map((item) => ({
        ...item,
        status: ["Interested", "Applied", "Accepted"].includes(item.status)
          ? item.status
          : "Interested",
      }));
      localStorage.setItem(opportunitiesKey, JSON.stringify(opportunities));
      return opportunities;
    } catch {
      localStorage.removeItem(opportunitiesKey);
    }
  }

  localStorage.setItem(opportunitiesKey, JSON.stringify(opportunityDefaults));
  return opportunityDefaults;
}

let opportunities = getOpportunities();
const profile = getProfile();

const languageButton = document.getElementById("languageButton");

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

function transliterateName(name, language) {
  if (language === "en") {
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
    return name.split(/(\s+)/).map((part) => {
      const normalized = part.replace(/[ًٌٍَُِّْـ]/g, "");
      if (knownNames[normalized]) return knownNames[normalized];
      return normalized.split("").map((letter) => letters[letter] ?? letter).join("");
    }).join("");
  }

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
  let result = name.toLowerCase().split(/(\s+)/).map((part) => {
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

function formatDeadline(dateString, language) {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

function renderStats() {
  const counts = {
    Interested: opportunities.filter((item) => item.status === "Interested").length,
    Applied: opportunities.filter((item) => item.status === "Applied").length,
    Accepted: opportunities.filter((item) => item.status === "Accepted").length,
  };

  document.getElementById("interestedCount").textContent = counts.Interested;
  document.getElementById("appliedCount").textContent = counts.Applied;
  document.getElementById("acceptedCount").textContent = counts.Accepted;
}

function renderOpportunities() {
  const language = document.documentElement.lang === "en" ? "en" : "ar";
  const copy = translations[language];
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const status = document.getElementById("statusFilter").value;
  const list = document.getElementById("opportunitiesList");

  const filtered = opportunities.filter((item) => {
    const matchesStatus = status === "all" || item.status === status;
    const title = (item.title[language] || "").toLowerCase();
    const type = (item.type[language] || "").toLowerCase();
    return matchesStatus && (!search || title.includes(search) || type.includes(search));
  });

  document.getElementById("opportunityTotal").textContent =
    `${filtered.length} ${copy.opportunitiesCount}`;

  if (!filtered.length) {
    list.innerHTML = `<div class="empty-state">${copy.empty}</div>`;
    return;
  }

  list.innerHTML = filtered.map((item) => `
    <article class="opportunity-card">
      <div class="opportunity-main">
        <span class="opportunity-type">${item.type[language]}</span>
        <h3>${item.title[language]}</h3>
        <span class="opportunity-status ${item.status}">${statusTranslations[language][item.status]}</span>
      </div>
      <div class="opportunity-meta">
        <span class="meta-label">${copy.deadlineLabel}</span>
        <span class="meta-value">${formatDeadline(item.deadline, language)}</span>
      </div>
      <div class="opportunity-meta">
        <span class="meta-label">${copy.probabilityLabel}</span>
        <div class="probability">
          <div class="probability-bar"><span style="width: ${item.probability}%"></span></div>
          <strong>${item.probability}%</strong>
        </div>
      </div>
    </article>
  `).join("");
}

function setLanguage(language) {
  const isArabic = language === "ar";
  const copy = translations[language];
  const savedNames = profile.fullNameTranslations || {};
  const profileName =
    savedNames[language] ||
    (isArabic ? profile.fullNameArabic : profile.fullNameEnglish) ||
    transliterateName(profile.fullName || (isArabic ? "طالب" : "Student"), language);
  const majorKey = profile.majorKey || findMajorKey(profile.major || "");
  const major =
    (majorKey && copy.majors[majorKey]) ||
    (profile.majorTranslations && profile.majorTranslations[language]) ||
    profile.major ||
    (isArabic ? "ملفك الدراسي" : "Your academic profile");

  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = copy.title;

  languageButton.querySelector("span").textContent = copy.language;
  languageButton.setAttribute("aria-label", copy.languageAria);
  document.getElementById("welcomeEyebrow").textContent = copy.welcomeEyebrow;
  document.getElementById("welcomeTitle").textContent =
    `${copy.welcomePrefix}${isArabic ? "، " : ", "}${profileName} 👋`;
  document.getElementById("studentMajor").textContent = major;
  document.getElementById("discoverButton").querySelector("span").textContent = copy.discover;
  document.getElementById("opportunitiesEyebrow").textContent = copy.opportunitiesEyebrow;
  document.getElementById("opportunitiesTitle").textContent = copy.opportunitiesTitle;
  document.getElementById("filterLabel").textContent = copy.filterLabel;
  document.getElementById("searchInput").placeholder = copy.searchPlaceholder;
  document.querySelector('[data-choice-for="statusFilter"]').setAttribute("aria-label", copy.filterLabel);

  const statusLabels = [copy.allStatuses, copy.interested, copy.applied, copy.accepted];
  document.querySelectorAll('[data-choice-for="statusFilter"] .choice-chip').forEach((chip, index) => {
    chip.textContent = statusLabels[index];
    const selected = chip.dataset.value === document.getElementById("statusFilter").value;
    chip.classList.toggle("active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });

  document.querySelector('[data-stat="interested"]').textContent = copy.interested;
  document.querySelector('[data-stat="applied"]').textContent = copy.applied;
  document.querySelector('[data-stat="accepted"]').textContent = copy.accepted;

  profile.language = language;
  localStorage.setItem(profileKey, JSON.stringify(profile));

  renderOpportunities();
}

languageButton.addEventListener("click", () => {
  const nextLanguage = document.documentElement.lang === "ar" ? "en" : "ar";
  setLanguage(nextLanguage);
});

document.getElementById("searchInput").addEventListener("input", renderOpportunities);
document.querySelectorAll('[data-choice-for="statusFilter"] .choice-chip').forEach((chip) => {
  chip.addEventListener("click", () => {
    document.getElementById("statusFilter").value = chip.dataset.value;
    document.querySelectorAll('[data-choice-for="statusFilter"] .choice-chip').forEach((item) => {
      const selected = item === chip;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderOpportunities();
  });
});

renderStats();
setLanguage(profile.language === "en" ? "en" : "ar");
