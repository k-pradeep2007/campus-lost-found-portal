const grid = document.getElementById("itemsGrid");
const form = document.getElementById("filterForm");
function itemCard(item) {
  const icon = item.category === "Documents" ? "🪪" : item.category === "Electronics" ? "🎧" : item.category === "Bags" ? "🎒" : item.category === "Stationery" ? "📓" : "🔎";
  return `<article class="item-card"><div class="item-image">${item.image ? `<img src="${escapeHTML(item.image)}" alt="Item photo" style="width:100%;height:145px;object-fit:cover">` : icon}</div><div class="item-body"><div class="item-top"><span class="pill ${item.type.toLowerCase()}">${escapeHTML(item.type)}</span><span class="pill ${item.status.toLowerCase()}">${escapeHTML(item.status)}</span></div><h3>${escapeHTML(item.itemName)}</h3><p>${escapeHTML(item.description)}</p><p>📍 ${escapeHTML(item.location)} · ${new Date(item.date).toLocaleDateString()}</p><p>Category: ${escapeHTML(item.category)}</p><div class="card-actions">${item.status === "Open" && getToken() ? `<button class="small-btn blue" onclick="claimItem('${item._id}')">Claim item</button>` : ""}</div></div></article>`;
}
async function loadItems() {
  grid.innerHTML = '<p class="muted">Loading...</p>';
  try {
    const params = new URLSearchParams(new FormData(form));
    const data = await api(`/items?${params}`);
    document.getElementById("totalItems").textContent = data.items.length;
    grid.innerHTML = data.items.length ? data.items.map(itemCard).join("") : '<div class="empty">No matching items found. Try changing your search.</div>';
  } catch (err) { grid.innerHTML = `<p class="form-message">${escapeHTML(err.message)}</p>`; }
}
form.addEventListener("submit", e => { e.preventDefault(); loadItems(); });
async function claimItem(id) {
  const message = prompt("Explain why you believe this item belongs to you:");
  if (!message?.trim()) return;
  try { await api("/claims", { method:"POST", body:JSON.stringify({ itemId:id, message }) }); alert("Claim submitted successfully."); }
  catch (err) { alert(err.message); }
}
loadItems();
