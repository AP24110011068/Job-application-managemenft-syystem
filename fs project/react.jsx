const data = window.TalentFlowData;

const icons = {
  briefcase: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6h4V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v1Zm-2 0V5a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v1h2.5A2.5 2.5 0 0 1 21 8.5v9A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-9A2.5 2.5 0 0 1 5.5 6H8Zm11 5.2V8.5a.5.5 0 0 0-.5-.5h-13a.5.5 0 0 0-.5.5v2.7c2.16.92 4.5 1.4 7 1.4s4.84-.48 7-1.4ZM5 13.34v4.16c0 .28.22.5.5.5h13a.5.5 0 0 0 .5-.5v-4.16a18.62 18.62 0 0 1-7 1.26c-2.48 0-4.82-.42-7-1.26Z"/></svg>',
  users: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm7.5 2a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Zm0-2a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM2 19.3C2 15.92 5.03 13 9.5 13S17 15.92 17 19.3c0 .94-.75 1.7-1.68 1.7H3.68C2.75 21 2 20.24 2 19.3Zm2-.3h11c-.18-2.2-2.26-4-5.5-4S4.18 16.8 4 19Zm13.18-3.52c.7-.31 1.52-.48 2.32-.48 2.77 0 4.5 1.86 4.5 4.2 0 .99-.81 1.8-1.8 1.8h-3.46c.17-.53.26-1.1.26-1.7 0-1.42-.65-2.73-1.82-3.82Z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1.5A2.5 2.5 0 0 1 22 6.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-13A2.5 2.5 0 0 1 4.5 4H6V3a1 1 0 0 1 1-1Zm13 8H4v9.5c0 .28.22.5.5.5h15a.5.5 0 0 0 .5-.5V10ZM4.5 6a.5.5 0 0 0-.5.5V8h16V6.5a.5.5 0 0 0-.5-.5h-15Zm2.5 7h3v3H7v-3Zm5 0h3v3h-3v-3Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3a1 1 0 0 1 1 1v15h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm14.7 4.29a1 1 0 0 1 .01 1.41l-5.1 5.16a1 1 0 0 1-1.36.06l-2.8-2.35-2.72 3.16a1 1 0 1 1-1.52-1.3l3.37-3.92a1 1 0 0 1 1.4-.11l2.83 2.37 4.48-4.47a1 1 0 0 1 1.41-.01Z"/></svg>',
};

let state = {
  role: data.company.activeRole,
  theme: localStorage.getItem("talentflow-theme") || "light",
  stage: data.stages[0].name,
  workflow: data.workflowSteps[0],
  botOpen: false,
  tipIndex: 0,
  companySearch: "",
  location: "Bengaluru",
  roleFilter: "All",
  workModeFilter: "All",
  resumeTemplate: data.resumeDesigner.templates[0],
};

function initials(name) {
  return name.split(" ").map((part) => part[0]).join("");
}

function panelHeader(title, action) {
  return `<div class="panel-header"><h2>${title}</h2><span>${action}</span></div>`;
}

function renderSidebar() {
  return `
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-mark">TF</span>
        <div><strong>${data.company.name}</strong><small>${data.company.workspace}</small></div>
      </div>
      <nav class="nav-list" aria-label="Main navigation">
        ${["Dashboard", "Jobs", "Candidates", "Interviews", "Feedback", "Reports"].map((item, index) => `
          <a class="${index === 0 ? "active" : ""}" href="#${item.toLowerCase()}"><span></span>${item}</a>
        `).join("")}
      </nav>
      <div class="side-pulse"><span>Live</span><strong>3 urgent hiring signals</strong></div>
      <div class="role-switcher">
        <p>View as</p>
        ${["Recruiter", "Hiring Manager", "Candidate"].map((role) => `
          <button data-role="${role}" class="${state.role === role ? "selected" : ""}">${role}</button>
        `).join("")}
      </div>
    </aside>
  `;
}

function renderTopbar() {
  return `
    <header class="topbar">
      <div><p>Welcome back, ${data.company.user}</p><strong>${state.role} dashboard</strong></div>
      <div class="search-box"><span></span><input aria-label="Search candidates and jobs" placeholder="Search candidates, jobs, interviews" /></div>
      <div class="profile-chip"><span>AR</span><div><strong>Ananya</strong><small>Admin</small></div></div>
      <button class="theme-toggle" data-action="theme" aria-label="Toggle light and dark mode">
        <span>${state.theme === "light" ? "Dark" : "Light"}</span><i></i>
      </button>
    </header>
  `;
}

function renderDiscoveryHub() {
  const query = state.companySearch.trim().toLowerCase();
  const companies = data.companies.filter((company) => (
    !query ||
    company.name.toLowerCase().includes(query) ||
    company.industry.toLowerCase().includes(query) ||
    company.hiringFor.toLowerCase().includes(query)
  ));
  const opportunities = data.opportunities.filter((job) => {
    const locationMatch = state.location === "All" || job.location === state.location || job.location === "Remote";
    const roleMatch = state.roleFilter === "All" || job.title.toLowerCase().includes(state.roleFilter.toLowerCase()) || job.tags.some((tag) => tag.toLowerCase().includes(state.roleFilter.toLowerCase()));
    const modeMatch = state.workModeFilter === "All" || job.type === state.workModeFilter;
    return locationMatch && roleMatch && modeMatch;
  });

  return `<section class="discovery-hub architecture-panel" id="companies">
    <div class="discovery-hero">
      <div>
        <p class="eyebrow">Company discovery</p>
        <h2>Find companies, nearby roles, and people to connect with.</h2>
      </div>
      <div class="discovery-search">
        <input data-input="companySearch" value="${state.companySearch}" placeholder="Search company, industry, or skill" />
        <select data-input="location">
          <option ${state.location === "All" ? "selected" : ""}>All</option>
          ${data.filters.locations.map((location) => `<option ${state.location === location ? "selected" : ""}>${location}</option>`).join("")}
        </select>
      </div>
    </div>
    <div class="filter-strip">
      <span>Role</span>
      ${["All"].concat(data.filters.roles).map((role) => `<button data-filter-role="${role}" class="${state.roleFilter === role ? "selected" : ""}">${role}</button>`).join("")}
      <span>Mode</span>
      ${["All"].concat(data.filters.workModes).map((mode) => `<button data-filter-mode="${mode}" class="${state.workModeFilter === mode ? "selected" : ""}">${mode}</button>`).join("")}
    </div>
    <div class="company-grid">
      ${companies.map((company) => `<article class="company-card ${company.color}">
        <div class="company-logo">${company.name.slice(0, 2).toUpperCase()}</div>
        <div><strong>${company.name}</strong><p>${company.industry} / ${company.location}</p></div>
        <span>${company.roles} roles</span>
        <small>${company.hiringFor}</small>
        <button>View company</button>
      </article>`).join("") || `<div class="empty-state">No companies found. Try another skill or location.</div>`}
    </div>
    <div class="opportunity-board">
      ${panelHeader("Opportunities Near You", `${opportunities.length} matches`)}
      <div class="opportunity-list">
        ${opportunities.map((job) => `<article class="opportunity-card">
          <div><strong>${job.title}</strong><p>${job.company} / ${job.location} / ${job.type}</p></div>
          <div class="job-tags">${job.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
          <div class="opportunity-meta"><span>${job.salary}</span><strong>${job.match}% match</strong><button>Apply</button></div>
        </article>`).join("") || `<div class="empty-state">No nearby opportunities match the selected filters.</div>`}
      </div>
    </div>
  </section>`;
}

function renderProfilesConnect() {
  return `<article class="panel architecture-panel profiles-panel" id="profiles">
    ${panelHeader("Profiles & Connect", "Network")}
    <div class="profile-grid">
      ${data.candidateProfiles.map((profile) => `<article class="profile-card ${profile.color}">
        <div class="profile-ring" style="--score:${profile.completeness}">${initials(profile.name)}</div>
        <strong>${profile.name}</strong>
        <p>${profile.headline} / ${profile.location}</p>
        <span>${profile.status}</span>
        <small>${profile.completeness}% profile / ${profile.connections} connections</small>
        <button>Connect</button>
      </article>`).join("")}
    </div>
  </article>`;
}

function renderResumeDesigner() {
  return `<article class="panel architecture-panel resume-designer" id="resume-designer">
    <div class="resume-builder-copy">
      ${panelHeader("Resume Designer", `${data.resumeDesigner.score}% ATS score`)}
      <p>Choose a template, arrange sections, and improve ATS readiness before applying.</p>
      <div class="template-row">
        ${data.resumeDesigner.templates.map((template) => `<button data-template="${template}" class="${state.resumeTemplate === template ? "selected" : ""}">${template}</button>`).join("")}
      </div>
      <div class="resume-suggestions">
        ${data.resumeDesigner.suggestions.map((tip) => `<div><span></span>${tip}</div>`).join("")}
      </div>
    </div>
    <div class="resume-preview">
      <div class="resume-paper">
        <h3>${state.resumeTemplate}</h3>
        ${data.resumeDesigner.sections.map((section, index) => `<div class="resume-section" style="--delay:${index * 60}ms"><strong>${section}</strong><span></span></div>`).join("")}
      </div>
    </div>
  </article>`;
}

function renderAttentionRail() {
  return `<section class="attention-rail" aria-label="Attention notifications">
    ${data.alerts.map((alert) => `<button class="attention-pill ${alert.color}"><span></span><strong>${alert.label}</strong><small>${alert.action}</small></button>`).join("")}
  </section>`;
}

function renderHero() {
  return `
    <section class="hero-panel">
      <div>
        <p class="eyebrow">Recruitment command center</p>
        <h1>Move every candidate from resume to offer with one clear workflow.</h1>
        <p class="hero-copy">A realistic hiring workspace for recruiters, managers, and candidates with resume parsing, interviews, feedback, reporting, and protected role access.</p>
      </div>
      <div class="hero-actions"><button class="button primary">Post job</button><button class="button secondary">Schedule</button></div>
      <div class="hero-visual" aria-hidden="true">
        <div class="mini-window"><span></span><span></span><span></span><strong>Pipeline health</strong>
          <div class="mini-chart">${["42%", "68%", "54%", "86%", "73%"].map((height) => `<i style="--h:${height}"></i>`).join("")}</div>
        </div>
      </div>
    </section>
  `;
}

function renderMetrics() {
  return `<section class="metric-grid" aria-label="Hiring metrics">
    ${data.metrics.map((metric, index) => `
      <article class="metric-card ${metric.tone}" style="--delay:${index * 70}ms">
        <span class="metric-icon">${icons[metric.icon]}</span>
        <div><p>${metric.label}</p><strong>${metric.value}</strong><small>${metric.trend}</small></div>
      </article>
    `).join("")}
  </section>`;
}

function renderWorkflow() {
  return `
    <article class="workflow-experience architecture-panel">
      <div class="workflow-copy">
        <p class="eyebrow">Interactive hiring path</p>
        <h2>${state.workflow.title}</h2>
        <p>${state.workflow.detail}</p>
      </div>
      <div class="workflow-orbit" aria-label="Hover hiring steps">
        ${data.workflowSteps.map((step, index) => `
          <button class="workflow-node ${step.color} ${state.workflow.name === step.name ? "active" : ""}" data-workflow="${step.name}" style="--i:${index}">
            <span>${icons[step.icon]}</span><strong>${step.name}</strong><small>${step.title}</small>
          </button>
        `).join("")}
      </div>
    </article>
  `;
}

function renderFeatureOrbit() {
  return `<article class="panel architecture-panel feature-orbit-panel">
    ${panelHeader("ATS Options Inspired by Real Hiring Platforms", "Hover options")}
    <div class="feature-orbit-grid">
      ${data.atsOptions.map((feature) => `<button class="feature-bubble ${feature.color}"><span>${feature.badge}</span><strong>${feature.name}</strong><small>${feature.detail}</small></button>`).join("")}
    </div>
  </article>`;
}

function renderPipeline() {
  const selectedStage = data.stages.find((stage) => stage.name === state.stage);
  return `<article class="panel wide" id="candidates">
    ${panelHeader("Candidate Pipeline", "Kanban view")}
    <div class="stage-tabs">
      ${data.stages.map((stage) => `<button data-stage="${stage.name}" class="${state.stage === stage.name ? "selected" : ""}">${stage.name}<span>${stage.count}</span></button>`).join("")}
    </div>
    <div class="candidate-list">
      ${selectedStage.candidates.map((candidate) => `
        <div class="candidate-card">
          <div class="candidate-avatar">${initials(candidate.name)}</div>
          <div class="candidate-main">
            <strong>${candidate.name}</strong><p>${candidate.role} / ${candidate.source}</p>
            <div class="skill-row">${candidate.skills.map((skill) => `<span>${skill}</span>`).join("")}</div>
          </div>
          <div class="score-ring" style="--score:${candidate.score}"><span>${candidate.score}</span></div>
        </div>
      `).join("")}
    </div>
  </article>`;
}

function renderSchedule() {
  return `<article class="panel" id="interviews">
    ${panelHeader("Today's Interviews", "Synced")}
    <div class="timeline">
      ${data.interviews.map((interview) => `
        <div class="timeline-item"><time>${interview.time}</time><div><strong>${interview.candidate}</strong><p>${interview.type}</p><small>${interview.panel} / ${interview.status}</small></div></div>
      `).join("")}
    </div>
  </article>`;
}

function renderResumeParser() {
  return `<article class="panel" id="resume-parser">
    ${panelHeader("Resume Parser", `${data.parsedResume.match}% match`)}
    <div class="resume-drop"><span>${icons.briefcase}</span><div><strong>${data.parsedResume.file}</strong><p>Profile created from resume parsing</p></div></div>
    <div class="parsed-fields">${data.parsedResume.fields.map((field) => `<div><span>${field.label}</span><strong>${field.value}</strong></div>`).join("")}</div>
  </article>`;
}

function renderJobs() {
  return `<article class="panel wide" id="jobs">
    ${panelHeader("Open Jobs", "18 active")}
    <div class="job-table">
      ${data.jobs.map((job) => `<div class="job-row"><div><strong>${job.title}</strong><p>${job.department} / ${job.location}</p></div><span>${job.applicants} applicants</span><span class="priority ${job.priority.toLowerCase()}">${job.priority}</span><span>${job.status}</span></div>`).join("")}
    </div>
  </article>`;
}

function renderAnalytics() {
  return `<article class="panel" id="reports">
    ${panelHeader("Hiring Analytics", "Live")}
    <div class="analytics-list">${data.analytics.map((item) => `<div class="analytics-item"><div><strong>${item.label}</strong><span>${item.value}%</span></div><progress value="${item.value}" max="100"></progress></div>`).join("")}</div>
  </article>`;
}

function renderSourceQuality() {
  return `<article class="panel" id="sources">
    ${panelHeader("Source Quality", "Live mix")}
    <div class="source-list">
      ${data.sources.map((source) => `<div class="source-item"><div><strong>${source.name}</strong><span>${source.candidates} candidates</span></div><div class="source-bar ${source.color}"><i style="width:${source.quality}%"></i></div><small>${source.quality}% quality</small></div>`).join("")}
    </div>
  </article>`;
}

function renderHiringHealth() {
  return `<article class="panel health-panel">
    ${panelHeader("Hiring Health", "Needs attention")}
    <div class="health-grid">${data.hiringHealth.map((item) => `<div class="health-card"><span>${item.label}</span><strong>${item.value}</strong><p>${item.detail}</p></div>`).join("")}</div>
  </article>`;
}

function renderFeedback() {
  return `<article class="panel" id="feedback">
    ${panelHeader("Feedback Queue", "2 new")}
    <div class="feedback-list">${data.feedback.map((item) => `<div class="feedback-card"><strong>${item.verdict}</strong><p>${item.candidate}</p><small>${item.note}</small><span>${item.interviewer}</span></div>`).join("")}</div>
  </article>`;
}

function renderNotifications() {
  return `<article class="panel">
    ${panelHeader("Smart Alerts", "3 updates")}
    <div class="notification-list">${data.notifications.map((item) => `<div class="notification-card ${item.tone}"><span></span><div><strong>${item.title}</strong><p>${item.detail}</p></div></div>`).join("")}</div>
  </article>`;
}

function renderArchitecture() {
  return `<article class="panel wide architecture-panel" id="architecture">
    ${panelHeader("MERN Service Structure", "Upgradeable")}
    <div class="service-map">${data.services.map((service) => `<div class="service-card ${service.tone}"><strong>${service.name}</strong><span>${service.detail}</span></div>`).join("")}</div>
    <div class="database-strip"><strong>MongoDB collections</strong><div>${data.collections.map((item) => `<span>${item}</span>`).join("")}</div></div>
    <details class="blueprint-details"><summary>Project diagrams from the Word document</summary><div class="blueprint-grid"><img src="./docx_media/image3.png" alt="MERN architecture diagram from project document" /><img src="./docx_media/image2.png" alt="Recruiter candidate and hiring manager user flow diagram" /></div></details>
  </article>`;
}

function renderActivity() {
  return `<article class="panel" id="dashboard">
    ${panelHeader("Automation Log", "Updated now")}
    <ul class="activity-list">${data.activity.map((item) => `<li>${item}</li>`).join("")}</ul>
  </article>`;
}

function renderHelperBot() {
  return `<aside class="helper-bot ${state.botOpen ? "open" : ""}" aria-label="TalentFlow helper bot">
    <button class="bot-avatar" data-action="bot" aria-label="Open helper bot"><span class="bot-face"><i></i><i></i></span></button>
    <div class="bot-card">
      <div><strong>Buddy Bot</strong><button data-action="close-bot" aria-label="Close helper bot">x</button></div>
      <p>${data.botTips[state.tipIndex]}</p>
      <div class="bot-actions"><button data-action="next-tip">Next tip</button><a href="#candidates">Open pipeline</a></div>
    </div>
  </aside>`;
}

function renderApp() {
  document.body.dataset.theme = state.theme;
  document.getElementById("root").innerHTML = `
    <main class="app-shell">
      ${renderSidebar()}
      <section class="workspace">
        ${renderTopbar()}
        ${renderAttentionRail()}
        ${renderHero()}
        ${renderMetrics()}
        <section class="content-grid">
          ${renderWorkflow()}
          ${renderDiscoveryHub()}
          ${renderFeatureOrbit()}
          ${renderResumeDesigner()}
          ${renderProfilesConnect()}
          ${renderPipeline()}
          ${renderSchedule()}
          ${renderResumeParser()}
          ${renderJobs()}
          ${renderAnalytics()}
          ${renderSourceQuality()}
          ${renderHiringHealth()}
          ${renderFeedback()}
          ${renderNotifications()}
          ${renderArchitecture()}
          ${renderActivity()}
        </section>
      </section>
      ${renderHelperBot()}
    </main>
  `;
}

document.addEventListener("click", (event) => {
  const roleButton = event.target.closest("[data-role]");
  const stageButton = event.target.closest("[data-stage]");
  const actionButton = event.target.closest("[data-action]");
  const roleFilterButton = event.target.closest("[data-filter-role]");
  const modeFilterButton = event.target.closest("[data-filter-mode]");
  const templateButton = event.target.closest("[data-template]");

  if (roleButton) state.role = roleButton.dataset.role;
  if (stageButton) state.stage = stageButton.dataset.stage;
  if (roleFilterButton) state.roleFilter = roleFilterButton.dataset.filterRole;
  if (modeFilterButton) state.workModeFilter = modeFilterButton.dataset.filterMode;
  if (templateButton) state.resumeTemplate = templateButton.dataset.template;
  if (actionButton?.dataset.action === "theme") {
    state.theme = state.theme === "light" ? "dark" : "light";
    localStorage.setItem("talentflow-theme", state.theme);
  }
  if (actionButton?.dataset.action === "bot") state.botOpen = !state.botOpen;
  if (actionButton?.dataset.action === "close-bot") state.botOpen = false;
  if (actionButton?.dataset.action === "next-tip") state.tipIndex = (state.tipIndex + 1) % data.botTips.length;

  if (roleButton || stageButton || actionButton || roleFilterButton || modeFilterButton || templateButton) renderApp();
});

document.addEventListener("input", (event) => {
  const input = event.target.closest("[data-input]");
  if (!input) return;
  state[input.dataset.input] = input.value;
  renderApp();
});

document.addEventListener("change", (event) => {
  const input = event.target.closest("[data-input]");
  if (!input) return;
  state[input.dataset.input] = input.value;
  renderApp();
});

document.addEventListener("mouseover", (event) => {
  const workflowButton = event.target.closest("[data-workflow]");
  if (!workflowButton) return;
  state.workflow = data.workflowSteps.find((step) => step.name === workflowButton.dataset.workflow);
  renderApp();
});

renderApp();
