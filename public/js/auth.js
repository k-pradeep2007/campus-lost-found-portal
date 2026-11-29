const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
async function submitAuth(form, endpoint) {
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const message = document.getElementById("formMessage");
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const result = await api(endpoint, { method:"POST", body:JSON.stringify(data) });
      saveSession(result);
      setMessage(message, "Success! Redirecting...", true);
      setTimeout(() => window.location.href = "/dashboard.html", 500);
    } catch (err) { setMessage(message, err.message); }
  });
}
if (loginForm) submitAuth(loginForm, "/auth/login");
if (registerForm) submitAuth(registerForm, "/auth/register");
