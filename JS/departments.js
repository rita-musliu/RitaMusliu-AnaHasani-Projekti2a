const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
  mainNav.classList.toggle("open");
});

const departmentSearch = document.getElementById("departmentSearch");
const departmentFilter = document.getElementById("departmentFilter");
const departmentCards = document.querySelectorAll(".department-card-full");
const noDepartments = document.getElementById("noDepartments");

function filterDepartments() {
  const searchValue = departmentSearch.value.toLowerCase().trim();
  const filterValue = departmentFilter.value;
  let visibleCount = 0;

  departmentCards.forEach(function (card) {
    const name = card.querySelector("strong").textContent.toLowerCase();
    const description = card.querySelector("small").textContent.toLowerCase();
    const matchesSearch =
      name.includes(searchValue) || description.includes(searchValue);
    const matchesFilter =
      filterValue === "all" || card.dataset.category === filterValue;
    const isVisible = matchesSearch && matchesFilter;

    card.style.display = isVisible ? "flex" : "none";

    if (isVisible) {
      visibleCount++;
    }
  });

  noDepartments.style.display = visibleCount === 0 ? "block" : "none";
}

departmentSearch.addEventListener("input", filterDepartments);
departmentFilter.addEventListener("change", filterDepartments);

document.querySelectorAll(".department-card").forEach((card) => {
  const name = card.querySelector("strong")?.textContent.trim();
  const slug = departments.find((item) => item.name === name)?.slug;
  if (slug) card.href = `specificdep.html?department=${slug}`;
});
