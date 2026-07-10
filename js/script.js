document.addEventListener("DOMContentLoaded", function () {
  highlightActiveNavLink();
  updateNavAuthLink();
  setFooterYear();
});
function highlightActiveNavLink() {
  const currentPage = document.body.getAttribute("data-page");
  const links = document.querySelectorAll(".nav-links a");
  links.forEach(function (link) {
    if (link.getAttribute("data-page") === currentPage) {
      link.classList.add("active");
    }
  });
}
function updateNavAuthLink() {
  const authLink = document.getElementById("navAuthLink");
  if (!authLink) return;
  const currentUser = localStorage.getItem("currentUser");
  if (currentUser) {
    authLink.textContent = "Logout";
    authLink.setAttribute("href", "#");
    authLink.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("currentUser");
      window.location.href = "index.html";
    });
  } else {
    authLink.textContent = "Login";
    authLink.setAttribute("href", "login.html");
  }
}
function setFooterYear() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}
