const form = document.getElementById("reportForm");
if (!requireLogin()) throw new Error("Login required");
form.date.value = new Date().toISOString().slice(0,10);
form.addEventListener("submit", async e => {
  e.preventDefault();
  const message = document.getElementById("formMessage");
  try {
    const data = new FormData(form);
    await api("/items", { method:"POST", body:data });
    setMessage(message, "Report submitted successfully!", true);
    form.reset(); form.date.value = new Date().toISOString().slice(0,10);
  } catch (err) { setMessage(message, err.message); }
});
