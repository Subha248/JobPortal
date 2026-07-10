function getAllUsers() {
  const data = localStorage.getItem("users");
  return data ? JSON.parse(data) : [];
}
function saveAllUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}
function handleRegisterForm() {
  const form = document.getElementById("registerForm");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const phone = document.getElementById("regPhone").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;
    let isValid = true;
    if (name.length < 3) {
      showError("regNameError", "Name must be at least 3 characters");
      isValid = false;
    } else {
      hideError("regNameError");
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showError("regEmailError", "Enter a valid email address");
      isValid = false;
    } else {
      hideError("regEmailError");
    }
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
      showError("regPhoneError", "Phone number must be 10 digits");
      isValid = false;
    } else {
      hideError("regPhoneError");
    }
    if (password.length < 6) {
      showError("regPasswordError", "Password must be at least 6 characters");
      isValid = false;
    } else {
      hideError("regPasswordError");
    }
    if (password !== confirmPassword) {
      showError("regConfirmError", "Passwords do not match");
      isValid = false;
    } else {
      hideError("regConfirmError");
    }
    if (!isValid) return;
    const users = getAllUsers();
    const alreadyExists = users.some(function (u) {
      return u.email === email;
    });
    if (alreadyExists) {
      showMessage("registerMessage", "An account with this email already exists.", "error");
      return;
    }
    users.push({ name: name, email: email, phone: phone, password: password });
    saveAllUsers(users);
    showMessage("registerMessage", "Registration successful! Redirecting to login...", "success");
    setTimeout(function () {
      window.location.href = "login.html";
    }, 1500);
  });
}
function handleLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const users = getAllUsers();
    const matchedUser = users.find(function (u) {
      return u.email === email && u.password === password;
    });
    if (!matchedUser) {
      showMessage("loginMessage", "Invalid email or password.", "error");
      return;
    }
    localStorage.setItem("currentUser", email);
    showMessage("loginMessage", "Login successful! Redirecting...", "success");
    setTimeout(function () {
      window.location.href = "jobs.html";
    }, 1000);
  });
}
function loadProfile() {
  const profileSection = document.getElementById("profileSection");
  if (!profileSection) return;
  const currentEmail = localStorage.getItem("currentUser");
  if (!currentEmail) {
    window.location.href = "login.html";
    return;
  }
  const users = getAllUsers();
  const user = users.find(function (u) {
    return u.email === currentEmail;
  });
  if (!user) {
    window.location.href = "login.html";
    return;
  }
  document.getElementById("profileName").textContent = user.name;
  document.getElementById("profileEmail").textContent = user.email;
  document.getElementById("profilePhone").textContent = user.phone;
  renderAppliedJobs(currentEmail);
  const logoutBtn = document.getElementById("profileLogoutBtn");
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
}
function renderAppliedJobs(email) {
  const listContainer = document.getElementById("appliedJobsList");
  const appliedIds = JSON.parse(localStorage.getItem("applied_" + email) || "[]");
  if (appliedIds.length === 0) {
    listContainer.innerHTML = '<p class="empty-text">You haven\'t applied to any jobs yet.</p>';
    return;
  }
  listContainer.innerHTML = "";
  appliedIds.forEach(function (jobId) {
    const job = jobsData.find(function (j) {
      return j.id === jobId;
    });
    if (!job) return;
    const div = document.createElement("div");
    div.className = "applied-job";
    div.textContent = job.title + " at " + job.company + " (" + job.location + ")";
    listContainer.appendChild(div);
  });
}
function showError(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.style.display = "block";
}
function hideError(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = "none";
}
function showMessage(id, text, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = "message-box message-" + type;
  el.style.display = "block";
}
document.addEventListener("DOMContentLoaded", function () {
  handleRegisterForm();
  handleLoginForm();
  loadProfile();
});
