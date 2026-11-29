const API = "/api";
const getToken = () => localStorage.getItem("campusToken");
const getUser = () => { try { return JSON.parse(localStorage.getItem("campusUser")); } catch { return null; } };
function saveSession(data) { localStorage.setItem("campusToken", data.token); localStorage.setItem("campusUser", JSON.stringify(data.user)); }
function logout() { localStorage.removeItem("campusToken"); localStorage.removeItem("campusUser"); window.location.href = "/"; }
async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (getToken()) headers.Authorization = `Bearer ${getToken()}`;
  if (!(options.body instanceof FormData) && options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
  const response = await fetch(`${API}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
function requireLogin() { if (!getToken()) { window.location.href = "/login.html"; return false; } return true; }
function setMessage(el, message, success = false) { if (!el) return; el.textContent = message; el.className = success ? "form-message success" : "form-message"; }
function escapeHTML(value = "") { return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
function initNav() {
  const user = getUser();
  const login = document.getElementById("loginLink"), register = document.getElementById("registerLink"), dash = document.getElementById("dashboardLink");
  if (user && login) login.classList.add("hidden");
  if (user && register) register.classList.add("hidden");
  if (user && dash) dash.classList.remove("hidden");
  document.querySelectorAll("#logoutBtn").forEach(btn => btn.addEventListener("click", logout));
}
document.addEventListener("DOMContentLoaded", initNav);
