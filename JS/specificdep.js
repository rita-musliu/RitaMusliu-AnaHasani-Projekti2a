const params = new URLSearchParams(window.location.search);
const slug = params.get("department") || "cardiology";
const department =
  departments.find((item) => item.slug === slug) || departments[0];

document.getElementById("departmentTitle").textContent = department.name;
document.getElementById("departmentSubtitle").textContent = department.subtitle;
document.getElementById("departmentTag").textContent = department.name;
document.getElementById("departmentDescription").textContent =
  department.description;

document.getElementById("conditionsList").innerHTML = department.conditions
  .map((item) => `<li>${item}</li>`)
  .join("");

document.getElementById("diagnosticServices").innerHTML = department.services
  .map(
    (item, index) =>
      `<article class="info-card"><div class="icon-box">${["＋", "⌕", "♡", "✓"][index % 4]}</div><h3>${item}</h3><p>Available through our ${department.name} team.</p></article>`,
  )
  .join("");

const doctorLink = department.doctorSlug
  ? `<a class="text-link" href="specificdoc.html?doctor=${department.doctorSlug}">View Doctor Profile →</a>`
  : "";

document.getElementById("departmentDoctor").innerHTML =
  `<div class="card-body"><span class="pill">${department.name}</span><h3 style="margin-top:10px">${department.doctorName}</h3><p class="muted">Specialist team member</p>${doctorLink}</div>`;

const heroImage = document.querySelector(".page-hero-image");
heroImage.src = department.image;
heroImage.alt = department.name;
