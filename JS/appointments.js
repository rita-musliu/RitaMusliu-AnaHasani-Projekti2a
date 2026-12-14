const depSelect = document.getElementById("appointmentDepartment");
const docSelect = document.getElementById("appointmentDoctor");
const calendar = document.getElementById("appointmentCalendar");
const timeBox = document.getElementById("timeOptions");
const notice = document.getElementById("appointmentNotice");

let selectedDate = "";
let selectedTime = "";

departments.forEach((dep) => depSelect.add(new Option(dep.name, dep.slug)));

function fillDoctors() {
  const dep = departments.find((item) => item.slug === depSelect.value);
  docSelect.innerHTML = '<option value="">Select doctor</option>';

  if (dep) {
    docSelect.add(new Option(dep.doctorName, dep.doctorSlug || "medical-team"));
    docSelect.selectedIndex = 1;
  }
  updateSummary();
}

depSelect.addEventListener("change", fillDoctors);
docSelect.addEventListener("change", updateSummary);

const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const daysInMonth = new Date(
  now.getFullYear(),
  now.getMonth() + 1,
  0,
).getDate();

for (let i = 1; i <= daysInMonth; i++) {
  const date = new Date(now.getFullYear(), now.getMonth(), i);
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = i;
  button.disabled = date < today || date.getDay() === 0;

  button.addEventListener("click", () => {
    calendar
      .querySelectorAll("button")
      .forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    selectedDate = date.toLocaleDateString();
    updateSummary();
  });

  calendar.appendChild(button);
}

const times = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

timeBox.innerHTML = times
  .map((time) => `<button type="button">${time}</button>`)
  .join("");

timeBox.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    timeBox
      .querySelectorAll("button")
      .forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    selectedTime = button.textContent;
    updateSummary();
  });
});

function updateSummary() {
  document.getElementById("appointmentSummary").textContent =
    `${depSelect.value ? depSelect.selectedOptions[0].text : "No department selected"} · ` +
    `${docSelect.value ? docSelect.selectedOptions[0].text : "No doctor selected"} · ` +
    `${selectedDate || "No date selected"} · ` +
    `${selectedTime || "No time selected"}`;
}

document
  .getElementById("appointmentForm")
  .addEventListener("submit", (event) => {
    event.preventDefault();

    if (
      !depSelect.value ||
      !docSelect.value ||
      !selectedDate ||
      !selectedTime
    ) {
      notice.textContent = "Please choose a department, doctor, date and time.";
      notice.classList.add("show");
      return;
    }

    const booking = {
      department: depSelect.value,
      doctor: docSelect.value,
      reason: document.getElementById("appointmentReason").value,
      date: selectedDate,
      time: selectedTime,
    };

    sessionStorage.setItem("pendingAppointment", JSON.stringify(booking));
    window.location.href = "login.html?next=appointment";
  });
