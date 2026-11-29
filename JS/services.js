const services = [
  {
    icon: "+",
    title: "General Check-up",
    text: "Routine health assessment and preventive care.",
  },
  {
    icon: "♡",
    title: "Blood Tests",
    text: "Laboratory testing to support diagnosis and monitoring.",
  },
  {
    icon: "⌕",
    title: "Diagnostic Imaging",
    text: "Diagnostic examinations based on medical referral.",
  },
  {
    icon: "✚",
    title: "Specialist Consultation",
    text: "Appointments with experienced medical specialists.",
  },
  {
    icon: "▣",
    title: "Health Screening",
    text: "Preventive screening and early detection services.",
  },
  {
    icon: "♧",
    title: "Pediatric Care",
    text: "Medical assessment and care for children.",
  },
  {
    icon: "◉",
    title: "Eye Examination",
    text: "Vision checks and general eye health assessment.",
  },
  {
    icon: "✿",
    title: "Dental Care",
    text: "Preventive and general oral health services.",
  },
  {
    icon: "⌁",
    title: "Women’s Health",
    text: "Gynecological consultation and preventive care.",
  },
];

const servicesGrid = document.getElementById("servicesGrid");

servicesGrid.innerHTML = services
  .map(
    (s) => `
    <article class="service-card">
      <div class="icon-box">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <a class="service-link" href="appointments.html">Book a Visit →</a>
    </article>
  `,
  )
  .join("");
