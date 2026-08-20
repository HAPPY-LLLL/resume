/* Replace the values in resumeData to adapt this page to another role. */
const resumeData = {
  profile: {
    name: "李明远",
    initials: "LMY",
    role: "数字化实习生 - E\u2009M",
    kicker: "DIGITAL · AI TOOLS · SOFTWARE ENGINEERING",
    availability: "应聘数字化实习生 - EM",
    roleShort: "数字化实习生 - EM",
    availabilityDetail: "2026 年 8 月 25 日后到岗",
    availabilityShort: "8 月 25 日后",
    email: "lmy19375179136@163.com",
    phone: "19375179136",
    educationLevel: "硕士在读",
    internshipDuration: "3 个月",
    summary: "软件工程硕士在读，研究方向为人工智能应用；具备业务系统测试、前端开发、文档交付与 AI 工具辅助能力。",
    note: "聚焦 AI 工具、系统测试、前端开发与文档交付。",
    strengthIntro: "具备 AI 工具、系统测试、文档处理与前端开发基础。",
    quote: "关注把业务需求转化为清晰的文档、流程与可验证的交付。",
    quoteBy: "— 数字化实习岗位匹配",
    contactNote: "可于 2026 年 8 月 25 日后到岗，期望实习 3 个月。"
  }, 
  ticker: ["AI 工具应用", "系统测试", "前端开发", "文档交付", "流程优化", "项目协作"],
  education: [
    { period: "2024.09 — 2027.06", school: "湖南工商大学", degree: "软件工程学硕", research: "研究方向：人工智能应用。", courses: "相关课程：软件工程理论基础、软件分析与测试、软件开发方法学、软件体系结构、高级算法设计与分析等。" },
    { period: "2020.09 — 2024.06", school: "湖南信息学院", degree: "软件工程", courses: "相关课程：Web 前端开发、数据库课程设计、面向对象程序设计、数据结构、计算机网络等。" }
  ],
  projects: [
    { year: "2026.01 — 2026.07", title: "湖南电力市场主体超额收益评价及管控建议研究项目", description: "围绕超额收益评价及管控需求，形成技术报告和回收方案。", contributions: ["制定任务分工表和每周交付计划，跟进 3 名组员进度，项目整体提前 1 周完成。", "承担《湖南电力市场主体超额收益评价及管控研究》技术报告和《湖南省电力市场经营主体超额收益回收方案》撰写与提交，合计 8 万余字、100 余页。", "承担超额收益双层评价体系构建，协助识别 4 类典型超额收益场景，为回收规则优化提供分析依据。", "阶段性汇报 PPT 制作中，使用 Codex 辅助调整排版，使用 DeepSeek 编写适合 ChatGPT 的提示词优化文案，使用 Gemini 生成部分配图。"], result: "成果被委托方作为政策制定参考", tags: ["项目管理", "研究报告", "AI 工具"] },
    { year: "2024.10 — 2025.05", title: "湖南轨道交通项目", description: "承担轨道交通业务系统模块开发与质量保障，覆盖案件、审计、风险、造价咨询单位管理及移动端等场景。", contributions: ["承担案件管理、审计管理模块的缺陷定位与回归测试，累计处理并关闭 Bug 20+ 个，回归验证通过，未影响版本发布。", "参与风险管理模块、造价咨询单位管理模块的前端开发，并完成移动端 H5 页面适配。", "梳理异常业务流程 10+ 项，编写测试用例文档，支持功能验收通过率提升。"], result: "完成版本质量保障与功能验收支持", tags: ["软件测试", "前端开发", "H5 适配"] }
  ],
  campus: [
    { period: "2021.09 — 2024.06", role: "学习委员", org: "软件工程 4 班", overview: "负责班级教学事务协助、信息传达与任务跟进；在考研阶段优化素质拓展分材料收集流程。", description: "针对考研期间素质拓展分材料审核效率低的问题，搭建在线问题收集表，将高频咨询答复时间由 2 天缩短至 4 小时内，减少重复沟通量约 60%；培训 5 名负责人掌握审核标准，分组完成材料初审，汇总复核效率提升约 40%，全班材料按时通过院级审查。" },
    { period: "2020.09 — 2021.06", role: "干部", org: "综合办公室社团", overview: "协助组织社团早训、卫生等日常活动，统筹综合办公室成员值班安排，并与其他社团负责人沟通联谊活动。", description: "协助组织社团早训、卫生评比等日常活动 12 场，成员参与率稳定在 90% 以上；与 6 个兄弟社团沟通联谊事项，促成 2 次联合团建；编制值班排班表，值班安排未出现空缺。" }
  ],
  strengths: [
    { title: "AI 工具应用", description: "了解 ChatGPT、DeepSeek、Gemini、豆包等 AI 工具在信息检索和文档整理中的应用。" },
    { title: "软件测试与质量保障", description: "具备缺陷定位、回归测试、异常流程梳理与测试用例文档编写经验。" },
    { title: "前端开发基础", description: "承担业务系统前端模块开发，并完成移动端 H5 页面适配。" },
    { title: "网络管理员", description: "具备计算机网络基础。" },
    { title: "办公与语言能力", description: "熟悉 Office，获得 CET-6。" }
  ]
};

const resumeDataEnglish = {
  profile: {
    name: "Mingyuan Li", initials: "LMY", role: "Digitalization Intern - E\u2009M", kicker: "DIGITAL · AI TOOLS · SOFTWARE ENGINEERING",
    availability: "Applying for Digitalization Intern - EM", roleShort: "Digitalization Intern - EM", availabilityDetail: "Available from 25 August 2026", availabilityShort: "From 25 Aug",
    email: "lmy19375179136@163.com", phone: "19375179136", educationLevel: "Master's Candidate", internshipDuration: "3 Months",
    summary: "Master's candidate in Software Engineering, focused on applied AI, with hands-on experience in business system testing, front-end development, documentation delivery, and AI-enabled productivity.",
    note: "Focused on AI tools, system testing, front-end delivery, and documentation.", strengthIntro: "Working knowledge of AI tools, system testing, documentation, and front-end development.",
    quote: "Turning business needs into clear, verifiable digital deliverables.", quoteBy: "Digitalization Intern - E\u2009M", contactNote: "Available from 25 August 2026 for a three-month internship."
  },
  ticker: ["AI Tools", "System Testing", "Front-end Development", "Documentation", "Process Improvement", "Project Coordination"],
  education: [
    { period: "Sep 2024 — Jun 2027", school: "Hunan University of Technology and Business", degree: "MSc in Software Engineering", research: "Focus: Applied Artificial Intelligence.", courses: "Relevant coursework: Software Engineering Fundamentals, Software Analysis and Testing, Software Development Methodology, Software Architecture, and Advanced Algorithms." },
    { period: "Sep 2020 — Jun 2024", school: "Hunan Institute of Information Technology", degree: "BEng in Software Engineering", courses: "Relevant coursework: Web Front-end Development, Database Design, Object-Oriented Programming, Data Structures, and Computer Networks." }
  ],
  projects: [
    { year: "Jan 2026 — Jul 2026", title: "Hunan Power Market Excess Revenue Assessment and Control Study", description: "Developed technical reports and recovery proposals for excess-revenue assessment and control in the Hunan power market.", contributions: ["Established task allocation and weekly delivery plans; coordinated progress for three team members and completed the project one week ahead of schedule.", "Owned drafting and submission of two core deliverables totaling over 80,000 words and 100 pages.", "Built a two-tier excess-revenue assessment framework and identified four typical scenarios to inform recovery-rule optimization.", "Improved presentation delivery using Codex for layout, DeepSeek for prompt development, and Gemini for supporting visuals."], result: "Deliverables adopted by the client as policy-reference materials", tags: ["Project Management", "Technical Research", "AI Tools"] },
    { year: "Oct 2024 — May 2025", title: "Hunan Rail Transit Project", description: "Delivered development and quality assurance support for rail-transit business system modules across case, audit, risk, cost-consulting, and mobile scenarios.", contributions: ["Owned defect diagnosis and regression testing for case and audit modules; resolved 20+ defects without impacting release.", "Contributed to front-end development for risk-management and cost-consulting modules, including mobile H5 adaptation.", "Mapped 10+ exception workflows and authored test cases to support higher functional acceptance coverage."], result: "Supported release quality assurance and functional acceptance", tags: ["Software Testing", "Front-end Development", "Mobile H5"] }
  ],
  campus: [
    { period: "Sep 2021 — Jun 2024", role: "Academic Committee Member", org: "Software Engineering Class 4", overview: "Supported academic administration, information distribution, and task follow-up; improved document-collection workflows during the postgraduate entrance-exam period.", description: "Built an online inquiry form, reducing response time for common questions from two days to within four hours and cutting repeat communication by about 60%; trained five coordinators on review standards, improving consolidated review efficiency by about 40% and ensuring all submissions passed faculty review on time." },
    { period: "Sep 2020 — Jun 2021", role: "Office Committee Member", org: "General Office Student Society", overview: "Supported daily training and hygiene activities, coordinated duty rosters, and worked with peer societies on joint events.", description: "Supported 12 routine events with participation above 90%; coordinated with six peer societies to deliver two joint team-building events and maintained a complete duty roster without gaps." }
  ],
  strengths: [
    { title: "AI Tool Application", description: "Familiar with applying ChatGPT, DeepSeek, Gemini, and Doubao to information research and document preparation." },
    { title: "Software Testing & QA", description: "Hands-on experience in defect diagnosis, regression testing, exception-process mapping, and test-case documentation." },
    { title: "Front-end Development", description: "Delivered front-end modules for business systems and completed mobile H5 adaptation." },
    { title: "Network Administration", description: "Computer networking fundamentals." },
    { title: "Office & English", description: "Proficient in Microsoft Office; CET-6." }
  ]
};

let currentLanguage = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "zh";
const getResumeData = () => currentLanguage === "en" ? resumeDataEnglish : resumeData;

const bindValues = () => {
  const data = getResumeData();
  document.querySelectorAll("[data-bind]").forEach((element) => {
    const path = element.dataset.bind.split(".");
    let value = data;
    path.forEach((key) => { value = value?.[key]; });
    if (value == null) return;
    if (element.tagName === "A" && path.at(-1) === "email") {
      element.href = `mailto:${value}`;
    }
    const suffix = element.querySelector("span");
    element.textContent = value;
    if (suffix) element.append(suffix);
  });
  document.title = `${data.profile.name} | ${data.profile.role}`;
  document.querySelector("[data-current-year]").textContent = new Date().getFullYear();
  const profilePhoto = document.querySelector(".console-avatar img");
  if (profilePhoto) profilePhoto.alt = data.profile.name;
};

const renderTicker = () => {
  const ticker = document.querySelector("[data-ticker]");
  if (!ticker) return;
  const data = getResumeData();
  const items = [...data.ticker, ...data.ticker];
  ticker.innerHTML = items.map((item) => `<span class="ticker-item">${item}</span>`).join("");
};

const renderEducation = () => {
  const data = getResumeData();
  document.querySelector("[data-education-list]").innerHTML = data.education.map((item) => `
    <article class="timeline-item">
      <div class="timeline-period">${item.period}</div>
      <div class="timeline-card">
        <div class="timeline-main"><h3>${item.school}</h3><div class="timeline-degree">${item.degree}</div></div>
        <div class="timeline-detail">${item.research ? `<span>${item.research}</span>` : ""}<span>${item.courses}</span></div>
      </div>
    </article>`).join("");
};

const renderProjects = () => {
  const data = getResumeData();
  const projectCount = document.querySelector("[data-project-count]");
  if (projectCount) projectCount.textContent = `${String(data.projects.length).padStart(2, "0")} ${currentLanguage === "en" ? "Projects" : "项目"}`;
  document.querySelector("[data-project-list]").innerHTML = data.projects.map((item, index) => `
    <article class="project-item">
      <div class="project-number">${item.year}</div>
      <div class="project-card">
        <div class="project-topline"><span class="project-icon project-icon-${index + 1}" title="${currentLanguage === "en" ? "Project" : "项目"} ${index + 1}" aria-label="${currentLanguage === "en" ? "Project" : "项目"} ${index + 1}"></span></div>
        <div class="project-main"><h3 class="project-title">${item.title}</h3><p class="project-description">${item.description}</p><ul class="project-contributions">${item.contributions.map((contribution) => `<li>${contribution}</li>`).join("")}</ul></div>
        <div class="project-side"><p class="project-result">${item.result}</p><div class="tag-list">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div></div>
      </div>
    </article>`).join("");
};

const renderCampus = () => {
  const data = getResumeData();
  document.querySelector("[data-campus-list]").innerHTML = data.campus.map((item) => `
    <article class="timeline-item">
      <div class="timeline-period">${item.period}</div>
      <div class="timeline-card"><div class="timeline-main"><h3>${item.role}</h3><p class="timeline-org">${item.org}</p><p class="timeline-overview">${item.overview}</p><p class="timeline-detail">${item.description}</p></div></div>
    </article>`).join("");
};

const renderStrengths = () => {
  const data = getResumeData();
  document.querySelector("[data-strength-list]").innerHTML = data.strengths.map((item, index) => `
    <article class="capability-card"><span class="capability-index">${String(index + 1).padStart(2, "0")} / ${String(data.strengths.length).padStart(2, "0")}</span><span class="capability-chip">${item.title}</span><div><h3 class="capability-title">${item.title}</h3><p class="capability-description">${item.description}</p></div></article>`).join("");
};

const renderMetrics = () => {
  const metrics = currentLanguage === "en" ? [
    { value: "80", suffix: "k+", label: "Words Delivered", detail: "2 technical deliverables, 100+ pages" },
    { value: "20", suffix: "+", label: "Defects Resolved", detail: "Release unaffected after regression" },
    { value: "60", suffix: "%", label: "Less Repeat Communication", detail: "Online inquiry workflow improvement" },
    { value: "90", suffix: "%+", label: "Event Participation", detail: "Support across 12 routine events" }
  ] : [
    { value: "8", suffix: "万+", label: "核心文档字数", detail: "2 份文档，100 余页" },
    { value: "20", suffix: "+", label: "关闭缺陷", detail: "回归验证未影响版本发布" },
    { value: "60", suffix: "%", label: "减少重复沟通", detail: "在线问题收集流程优化" },
    { value: "90", suffix: "%+", label: "活动参与率", detail: "12 场日常活动组织支持" }
  ];
  document.querySelector("[data-metrics-list]").innerHTML = metrics.map((item) => `
    <article class="metric-card"><div class="metric-value" data-count-to="${item.value}"><span class="metric-number">${item.value}</span><span>${item.suffix}</span></div><div><div class="metric-label">${item.label}</div><p class="metric-detail">${item.detail}</p></div></article>`).join("");
};

const applyStaticLanguage = () => {
  const copy = currentLanguage === "en" ? {
    resumeBadge: "RESUME", navAbout: "Overview", navStrengths: "Capabilities", navProjects: "Projects", navCampus: "Campus", navEducation: "Education",
    languageLabel: "LANGUAGE", proposition: "Turning complex business needs into clear, verifiable digital delivery.", viewProjects: "View Projects", contactMe: "Contact Me", scrollText: "Explore",
    factEducation: "EDUCATION", factAvailability: "START DATE", factInternship: "INTERNSHIP", strengthsTitle: "Digital Capabilities",
    srOutcomes: "Outcomes", srCapabilities: "Digital Capabilities", srProjects: "Project Experience", srCampus: "Campus Experience", srEducation: "Education", srContact: "Contact Details",
    outcomesTitle: "Selected Outcomes", outcomesIntro: "Turning responsibilities into measurable outcomes across projects and campus work.",
    projectsTitle: "Project Experience", projectsIntro: "From technical research to business systems, focused on tangible contributions and delivery.",
    campusTitle: "Campus Experience", campusIntro: "Building process-improvement, collaboration, and coordination skills through campus roles.", campusSide: "Ownership · Collaboration · Improvement",
    educationTitle: "Education", educationIntro: "Software Engineering background with a focus on applied artificial intelligence.", educationSide: "Learning · Research · Application",
    contactTitle: "Let's Connect.", emailLabel: "EMAIL", phoneLabel: "PHONE", footerNote: "Digitalization Intern - EM · Resume", backToTop: "Back to top ↑"
  } : {
    resumeBadge: "个人简历", navAbout: "概览", navStrengths: "能力", navProjects: "项目", navCampus: "实践", navEducation: "教育",
    languageLabel: "语言", proposition: "把复杂业务，变成清晰、可验证的数字化交付。", viewProjects: "查看项目", contactMe: "联系我", scrollText: "向下探索",
    factEducation: "学历", factAvailability: "到岗", factInternship: "实习", strengthsTitle: "数字化能力",
    srOutcomes: "成果", srCapabilities: "数字化能力", srProjects: "项目经历", srCampus: "校园实践", srEducation: "教育背景", srContact: "联系方式",
    outcomesTitle: "关键成果", outcomesIntro: "在项目与校园实践中，把工作拆成动作，也把成果留下来。",
    projectsTitle: "项目经历", projectsIntro: "从研究报告到业务系统，关注自己的具体贡献与交付结果。",
    campusTitle: "校园实践", campusIntro: "在班级事务与社团活动中积累流程优化、协作与组织经验。", campusSide: "责任 · 协作 · 优化",
    educationTitle: "教育背景", educationIntro: "软件工程专业背景，研究方向为人工智能应用。", educationSide: "学习 · 研究 · 应用",
    contactTitle: "期待与您沟通。", emailLabel: "电子邮箱", phoneLabel: "联系方式", footerNote: "数字化实习生 - EM · 个人简历", backToTop: "回到顶部 ↑"
  };
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[key]) element.textContent = copy[key];
  });
  const badgeIcon = document.createElement("span");
  badgeIcon.className = "resume-badge-icon";
  badgeIcon.setAttribute("aria-hidden", "true");
  document.querySelector(".resume-badge")?.append(badgeIcon);
  const english = currentLanguage === "en";
  document.querySelector(".site-nav")?.setAttribute("aria-label", english ? "Primary navigation" : "主要导航");
  document.querySelector(".hero-console")?.setAttribute("aria-label", english ? "Profile overview" : "个人概览");
};

const syncLanguageControl = () => {
  const languageSelect = document.querySelector(".language-select");
  const english = currentLanguage === "en";
  if (languageSelect) {
    languageSelect.value = currentLanguage;
    languageSelect.setAttribute("aria-label", english ? "Select language" : "选择语言");
    languageSelect.querySelector("option[value='zh']").textContent = english ? "Simplified Chinese" : "简体中文";
  }
  document.documentElement.lang = currentLanguage === "en" ? "en" : "zh-CN";
  document.body.classList.toggle("is-english", english);
  const menuToggle = document.querySelector(".menu-toggle");
  if (menuToggle) menuToggle.setAttribute("aria-label", english ? "Open navigation" : "打开导航");
};

const renderPage = () => {
  bindValues();
  renderTicker();
  renderEducation();
  renderProjects();
  renderCampus();
  renderStrengths();
  renderMetrics();
  applyStaticLanguage();
  syncLanguageControl();
  refreshScrollReveals();
  setupMetricCounters();
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let revealObserver;
let metricObserver;

function refreshScrollReveals() {
  if (prefersReducedMotion.matches) return;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8%" });
  }
  const targets = document.querySelectorAll(".section-intro, .section-side-note, .metric-card, .capability-card, .project-item, .timeline-item, .contact-copy, .contact-aside");
  targets.forEach((target, index) => {
    if (!target.hasAttribute("data-reveal")) {
      target.setAttribute("data-reveal", "");
      target.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    }
    revealObserver.observe(target);
  });
}

function setupMetricCounters() {
  const metrics = document.querySelectorAll("[data-count-to]");
  if (prefersReducedMotion.matches) return;
  if (!metricObserver) {
    metricObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.counted === "true") return;
        const metric = entry.target;
        const number = metric.querySelector(".metric-number");
        const target = Number(metric.dataset.countTo);
        const startTime = performance.now();
        metric.dataset.counted = "true";
        const update = (time) => {
          const progress = Math.min((time - startTime) / 900, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          number.textContent = String(Math.round(target * eased));
          if (progress < 1) window.requestAnimationFrame(update);
        };
        number.textContent = "0";
        window.requestAnimationFrame(update);
        metricObserver.unobserve(metric);
      });
    }, { threshold: 0.45 });
  }
  metrics.forEach((metric) => metricObserver.observe(metric));
}

function setupMotion() {
  if (prefersReducedMotion.matches) {
    document.querySelectorAll("[data-reveal]").forEach((target) => target.classList.add("is-visible"));
    return;
  }
  window.requestAnimationFrame(() => document.body.classList.add("is-intro-visible"));
  refreshScrollReveals();
  setupMetricCounters();
}

function setupNavigationFeedback() {
  const header = document.querySelector("[data-site-header]");
  const links = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const sections = links.map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) })).filter((item) => item.section);
  let ticking = false;
  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 14);
    const readingLine = window.innerHeight * 0.34;
    let active = sections[0];
    sections.forEach((item) => {
      if (item.section.getBoundingClientRect().top <= readingLine) active = item;
    });
    links.forEach((link) => link.classList.toggle("is-active", link === active?.link));
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }, { passive: true });
  update();
}

const showToast = (message) => {
  const toast = document.querySelector("[data-toast]");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
};

const setupInteractions = () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", currentLanguage === "en" ? (open ? "Open navigation" : "Close navigation") : (open ? "打开导航" : "关闭导航"));
    nav.classList.toggle("is-open", !open);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", currentLanguage === "en" ? "Open navigation" : "打开导航");
      nav.classList.remove("is-open");
    }
  });
  const languageSelect = document.querySelector(".language-select");
  if (languageSelect) {
    languageSelect.addEventListener("change", (event) => {
      currentLanguage = event.target.value === "en" ? "en" : "zh";
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set("lang", currentLanguage);
      window.history.replaceState({}, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
      renderPage();
    });
  }
  const printButton = document.querySelector("[data-print]");
  if (printButton) printButton.addEventListener("click", () => window.print());
  const copyEmail = document.querySelector("[data-copy-email]");
  if (copyEmail) {
    copyEmail.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(resumeData.profile.email);
        showToast("邮箱已复制");
      } catch {
        showToast(resumeData.profile.email);
      }
    });
  }
};

document.body.classList.add("motion-ready");
renderPage();
setupInteractions();
setupMotion();
setupNavigationFeedback();
