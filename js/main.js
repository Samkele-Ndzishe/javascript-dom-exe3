// Demo credentials
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "password123";

// Modal
function getModal() {
  return document.getElementById("login-error");
}

function showModal() {
  const modal = getModal();
  modal.hidden = false;
  modal.querySelector("[data-dismiss-modal]").focus();
}

function hideModal() {
  const modal = getModal();
  if (modal.hidden) return;
  modal.hidden = true;
  document.getElementById("uname").focus();
}

// Login
function handleLoginSubmit(event) {
  event.preventDefault();

  const username = document.getElementById("uname").value.trim();
  const passwordField = document.getElementById("pwd");

  if (username === VALID_USERNAME && passwordField.value === VALID_PASSWORD) {
    window.location.href = "index.html";
  } else {
    passwordField.value = "";
    showModal();
  }
}

function initLogin() {
  const form = document.getElementById("login-form");
  const modal = getModal();
  if (!form || !modal) return;

  modal.hidden = true;
  form.addEventListener("submit", handleLoginSubmit);
  modal.querySelector("[data-dismiss-modal]").addEventListener("click", hideModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) hideModal();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") hideModal();
  });
}

// Sidebar
function setSidebarState(open) {
  const sidebar = document.querySelector(".nav-sidebar");
  const button = document.querySelector(".btn-toggle-nav");
  const menu = sidebar.querySelector("ul");
  const items = sidebar.querySelectorAll("li a, li span");

  sidebar.style.width = open ? "272px" : "50px";
  button.style.transform = open ? "rotate(90deg)" : "rotate(0deg)";

  // Show the list at once on open, hide it after the fade on close
  menu.style.transition = open ? "none" : "visibility 0s linear 500ms";
  menu.style.visibility = open ? "visible" : "hidden";
  items.forEach(function (item) {
    item.style.opacity = open ? "1" : "0";
  });

  button.setAttribute("aria-expanded", String(open));
  sidebar.setAttribute("aria-hidden", String(!open));
}

function initSidebar() {
  const button = document.querySelector(".btn-toggle-nav");
  if (!button || !document.querySelector(".nav-sidebar")) return;

  setSidebarState(false);
  button.addEventListener("click", function () {
    setSidebarState(button.getAttribute("aria-expanded") !== "true");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initLogin();
  initSidebar();
});