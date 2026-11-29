if (!requireLogin()) throw new Error("Login required");
const user = getUser();
document.getElementById("welcomeTitle").textContent = `Hello, ${user?.name || "student"}`;
const myItemsEl = document.getElementById("myItems"), myClaimsEl = document.getElementById("myClaims"), receivedEl = document.getElementById("receivedClaims");
function row(title, detail, status, actions = "") {
  return `<div class="list-row"><div><strong>${escapeHTML(title)}</strong><p>${escapeHTML(detail || "")}</p></div><div class="row-actions"><span class="pill ${String(status).toLowerCase()}">${escapeHTML(status)}</span>${actions}</div></div>`;
}
async function loadDashboard() {
  try {
    const [itemsData, claimsData, receivedData] = await Promise.all([api("/items/mine"), api("/claims/my"), api("/claims/received")]);
    myItemsEl.innerHTML = itemsData.items.length ? itemsData.items.map(i => row(i.itemName, `${i.type} · ${i.location}`, i.status, `<button class="small-btn" onclick="deleteItem('${i._id}')">Delete</button>`)).join("") : '<div class="empty">You have not reported any items yet.</div>';
    myClaimsEl.innerHTML = claimsData.claims.length ? claimsData.claims.map(c => row(c.item?.itemName || "Deleted item", c.message, c.status)).join("") : '<div class="empty">You have not submitted any claims.</div>';
    receivedEl.innerHTML = receivedData.claims.length ? receivedData.claims.map(c => row(c.item?.itemName || "Item", `${c.claimant?.name || "Student"}: ${c.message}`, c.status, c.status === "Pending" ? `<button class="small-btn blue" onclick="reviewClaim('${c._id}','Approved')">Approve</button><button class="small-btn" onclick="reviewClaim('${c._id}','Rejected')">Reject</button>` : c.status === "Approved" ? `<button class="small-btn blue" onclick="markRecovered('${c._id}')">Mark recovered</button>` : "")).join("") : '<div class="empty">No claims on your listings.</div>';
    if (user.role === "admin") await loadAdmin();
  } catch (err) { myItemsEl.innerHTML = `<p class="form-message">${escapeHTML(err.message)}</p>`; }
}
async function deleteItem(id) {
  if (!confirm("Delete this listing and its claims?")) return;
  try { await api(`/items/${id}`, { method:"DELETE" }); loadDashboard(); } catch (e) { alert(e.message); }
}
async function reviewClaim(id, status) {
  try { await api(`/claims/${id}/status`, { method:"PUT", body:JSON.stringify({status}) }); loadDashboard(); }
  catch (e) { alert(e.message); }
}
async function markRecovered(id) {
  try { await api(`/claims/${id}/recovered`, { method:"PUT" }); loadDashboard(); }
  catch (e) { alert(e.message); }
}
async function loadAdmin() {
  document.getElementById("adminSection").classList.remove("hidden");
  const stats = await api("/admin/stats");
  document.getElementById("adminStats").classList.remove("hidden");
  document.getElementById("adminStats").innerHTML = Object.entries(stats).map(([k,v]) => `<div class="stat-card"><strong>${v}</strong><span>${k.replace(/[A-Z]/g, m => " "+m).toUpperCase()}</span></div>`).join("");
  const claims = await api("/admin/claims");
  document.getElementById("adminClaims").innerHTML = claims.claims.length ? claims.claims.map(c => row(c.item?.itemName || "Item", `${c.claimant?.name || "Student"} · ${c.message}`, c.status)).join("") : '<div class="empty">No claims yet.</div>';
}
loadDashboard();
