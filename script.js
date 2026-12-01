const grid = document.getElementById("resourceGrid");
const searchInput = document.getElementById("searchInput");
const classFilter = document.getElementById("classFilter");
const subjectFilter = document.getElementById("subjectFilter");
const emptyState = document.getElementById("emptyState");

function renderResources() {
  const query = searchInput.value.trim().toLowerCase();
  const classValue = classFilter.value;
  const subjectValue = subjectFilter.value;
  const filtered = resources.filter(item => {
    const text = `${item.title} ${item.description} ${item.subject} class ${item.class}`.toLowerCase();
    return (classValue === "all" || item.class === classValue) &&
      (subjectValue === "all" || item.subject === subjectValue) && text.includes(query);
  });
  grid.innerHTML = filtered.map(item => `
    <article class="resource-card">
      <div class="resource-top"><span class="resource-tag">CLASS ${item.class}</span><span class="pdf-label">${item.available ? "▣ PDF" : "• SOON"}</span></div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="resource-meta">${escapeHTML(item.subject)} · Study resource</div>
      ${item.available && item.file ? `<a class="download-link" href="${encodeURI(item.file)}" target="_blank" rel="noopener">View / download PDF <span>↓</span></a>` : `<span class="download-link disabled">PDF coming soon</span>`}
    </article>`).join("");
  emptyState.hidden = filtered.length !== 0;
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}
[searchInput, classFilter, subjectFilter].forEach(el => el.addEventListener("input", renderResources));
document.querySelectorAll(".subject-card").forEach(button => button.addEventListener("click", () => {
  subjectFilter.value = button.dataset.subject; document.getElementById("resources").scrollIntoView(); renderResources();
}));
document.querySelectorAll("[data-class-link]").forEach(link => link.addEventListener("click", () => {
  classFilter.value = link.dataset.classLink; renderResources();
}));
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open"); menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
renderResources();
