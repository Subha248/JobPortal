const jobsData = [
  {
    id: 1,
    title: "Java Developer",
    company: "Infosys",
    location: "Chennai",
    salary: "₹6 LPA",
    experience: "0 - 1 years"
  },
  {
    id: 2,
    title: "Web Developer",
    company: "Zoho",
    location: "Chennai",
    salary: "₹5 LPA",
    experience: "0 - 2 years"
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "Freshworks",
    location: "Chennai",
    salary: "₹7 LPA",
    experience: "1 - 3 years"
  },
  {
    id: 4,
    title: "Data Analyst",
    company: "TCS",
    location: "Bengaluru",
    salary: "₹5.5 LPA",
    experience: "0 - 1 years"
  },
  {
    id: 5,
    title: "Backend Developer (Node.js)",
    company: "Cognizant",
    location: "Chennai",
    salary: "₹6.5 LPA",
    experience: "1 - 2 years"
  },
  {
    id: 6,
    title: "Software Test Engineer",
    company: "Wipro",
    location: "Hyderabad",
    salary: "₹4.5 LPA",
    experience: "0 - 1 years"
  },
  {
    id: 7,
    title: "Android Developer",
    company: "HCL Technologies",
    location: "Bengaluru",
    salary: "₹6 LPA",
    experience: "1 - 3 years"
  },
  {
    id: 8,
    title: "Python Developer",
    company: "Accenture",
    location: "Chennai",
    salary: "₹6.2 LPA",
    experience: "0 - 2 years"
  }
];
document.addEventListener("DOMContentLoaded", function () {
  const featuredContainer = document.getElementById("featuredJobs");
  if (featuredContainer) {
    renderJobs(jobsData.slice(0, 4), "featuredJobs");
  }
  const allJobsContainer = document.getElementById("allJobs");
  if (allJobsContainer) {
    renderJobs(jobsData, "allJobs");
    setupSearch();
  }
  const homeSearchForm = document.getElementById("homeSearchForm");
  if (homeSearchForm) {
    homeSearchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const query = document.getElementById("homeSearchInput").value.trim();
      window.location.href = "jobs.html?search=" + encodeURIComponent(query);
    });
  }
});
function renderJobs(jobs, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  if (jobs.length === 0) {
    container.innerHTML = '<p class="no-results">No jobs match your search.</p>';
    return;
  }
  jobs.forEach(function (job) {
    const card = document.createElement("div");
    card.className = "job-card";
    card.innerHTML =
      "<h3>" + job.title + "</h3>" +
      '<p class="company">' + job.company + "</p>" +
      '<p class="details">📍 ' + job.location + "</p>" +
      '<p class="details">🧑‍💼 Experience: ' + job.experience + "</p>" +
      '<p class="salary">' + job.salary + "</p>" +
      '<button class="apply-btn" data-job-id="' + job.id + '">Apply</button>';
    container.appendChild(card);
  });
  const applyButtons = container.querySelectorAll(".apply-btn");
  applyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyToJob(parseInt(btn.getAttribute("data-job-id")), btn);
    });
  });
  markAppliedButtons(container);
}
function setupSearch() {
  const searchInput = document.getElementById("jobsSearchInput");
  const searchForm = document.getElementById("jobsSearchForm");
  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get("search");
  if (initialQuery) {
    searchInput.value = initialQuery;
    filterJobs(initialQuery);
  }
  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    filterJobs(searchInput.value.trim());
  });
}
function filterJobs(query) {
  const lowerQuery = query.toLowerCase();
  const filtered = jobsData.filter(function (job) {
    return (
      job.title.toLowerCase().includes(lowerQuery) ||
      job.company.toLowerCase().includes(lowerQuery) ||
      job.location.toLowerCase().includes(lowerQuery)
    );
  });
  renderJobs(filtered, "allJobs");
}
function applyToJob(jobId, buttonEl) {
  const currentEmail = localStorage.getItem("currentUser");
  if (!currentEmail) {
    alert("Please login before applying to a job.");
    window.location.href = "login.html";
    return;
  }
  const key = "applied_" + currentEmail;
  const appliedJobs = JSON.parse(localStorage.getItem(key) || "[]");
  if (appliedJobs.includes(jobId)) {
    alert("You have already applied to this job.");
    return;
  }
  appliedJobs.push(jobId);
  localStorage.setItem(key, JSON.stringify(appliedJobs));
  buttonEl.textContent = "Applied ✔";
  buttonEl.disabled = true;
  alert("Application Submitted Successfully");
}
function markAppliedButtons(container) {
  const currentEmail = localStorage.getItem("currentUser");
  if (!currentEmail) return;
  const appliedJobs = JSON.parse(localStorage.getItem("applied_" + currentEmail) || "[]");
  const buttons = container.querySelectorAll(".apply-btn");
  buttons.forEach(function (btn) {
    const jobId = parseInt(btn.getAttribute("data-job-id"));
    if (appliedJobs.includes(jobId)) {
      btn.textContent = "Applied ✔";
      btn.disabled = true;
    }
  });
}
