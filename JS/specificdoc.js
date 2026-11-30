const params = new URLSearchParams(window.location.search);
const slug = params.get("doctor") || "arben-krasniqi";
const doctor = doctors.find((item) => item.slug === slug) || doctors[0];

document.getElementById("doctorName").textContent = doctor.name;
document.getElementById("doctorDepartment").textContent =
  doctor.department + " Department";
document.getElementById("doctorIntro").textContent =
  doctor.specialty +
  " providing thoughtful, professional care at MediNova Polyclinic.";
document.getElementById("doctorBio").textContent =
  doctor.bio +
  " The doctor works closely with patients to understand their concerns, explain available options and develop an appropriate care plan.";
document.getElementById("expertiseList").innerHTML = doctor.expertise
  .concat([
    "Patient consultation and assessment",
    "Preventive care and follow-up",
  ])
  .map((item) => `<li>${item}</li>`)
  .join("");
document.getElementById("doctorSchedule").textContent = doctor.schedule;
document.getElementById("doctorServices").innerHTML = [
  "Initial consultation",
  "Medical assessment",
  "Follow-up visit",
]
  .map(
    (item) =>
      `<article class="info-card"><div class="icon-box">＋</div><h3>${item}</h3><p>Available by appointment.</p></article>`,
  )
  .join("");

const heroImage = document.querySelector(".page-hero-image");
heroImage.src = doctor.image;
heroImage.alt = doctor.name;
