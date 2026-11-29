const grid = document.getElementById("doctorsGrid");
const searchInput = document.getElementById("doctorSearch");
const departmentSelect = document.getElementById("doctorDepartment");
const noDoctors = document.getElementById("noDoctors");

function renderDoctors() {
  const query = searchInput.value.trim().toLowerCase();
  const department = departmentSelect.value;

  const filtered = doctors.filter((doc) => {
    const matchesName = doc.name.toLowerCase().includes(query);
    const matchesDepartment =
      department === "" || doc.department === department;
    return matchesName && matchesDepartment;
  });

  grid.innerHTML = filtered
    .map(
      (doc) => `
      <a class="doc-card" href="specificdoc.html?doctor=${doc.slug}">
        <div class="doc-photo">
          <img src="${doc.image}" alt="${doc.name}">
        </div>
        <div class="doc-body">
          <span class="doc-pill">${doc.department}</span>
          <h3>${doc.name}</h3>
          <p>${doc.specialty}</p>
          <span class="doc-link">View Profile →</span>
        </div>
      </a>
    `,
    )
    .join("");

  noDoctors.style.display = filtered.length ? "none" : "block";
}

searchInput.addEventListener("input", renderDoctors);
departmentSelect.addEventListener("change", renderDoctors);

renderDoctors();
