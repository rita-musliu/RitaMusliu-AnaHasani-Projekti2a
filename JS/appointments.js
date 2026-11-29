const depSelect = document.getElementById('appointmentDepartment');
const docSelect = document.getElementById('appointmentDoctor');
departmentsData.forEach(dep => depSelect.add(new Option(dep[1], dep[0])));
function fillDoctors() {
    const dep = departmentsData.find(item => item[0] === depSelect.value);
    docSelect.innerHTML = '<option value="">Select doctor</option>';
    doctorsData.filter(doc => !dep || doc[3] === dep[1]).forEach(doc => docSelect.add(new Option(doc[1], doc[0])));
    if (dep && !doctorsData.some(doc => doc[3] === dep[1])) docSelect.add(new Option('MediNova Medical Team', 'medical-team'));
}
depSelect.addEventListener('change', fillDoctors);
const calendar = document.getElementById('appointmentCalendar');
let selectedDate = '';
let selectedTime = '';
const now = new Date();
for (let i = 1; i <= 28; i++) {
    const date = new Date(now.getFullYear(), now.getMonth(), i);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = i;
    button.disabled = date < new Date(now.getFullYear(), now.getMonth(), now.getDate());
    button.addEventListener('click', () => {
        calendar.querySelectorAll('button').forEach(item => item.classList.remove('selected'));
        button.classList.add('selected');
        selectedDate = date.toLocaleDateString();
        updateSummary();
    });
    calendar.appendChild(button);
}
const times = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00'];
document.getElementById('timeOptions').innerHTML = times.map(time => `<button type="button">${time}</button>`).join('');
document.querySelectorAll('#timeOptions button').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('#timeOptions button').forEach(item => item.classList.remove('selected'));
    button.classList.add('selected');
    selectedTime = button.textContent;
    updateSummary();
}));
function updateSummary() {
    document.getElementById('appointmentSummary').textContent = `${depSelect.selectedOptions[0]?.text || 'No department selected'} · ${docSelect.selectedOptions[0]?.text || 'No doctor selected'} · ${selectedDate || 'No date selected'} · ${selectedTime || 'No time selected'}`;
}
docSelect.addEventListener('change', updateSummary);
document.getElementById('appointmentForm').addEventListener('submit', event => {
    event.preventDefault();
    if (!depSelect.value || !docSelect.value || !selectedDate || !selectedTime) {
        const notice = document.getElementById('appointmentNotice');
        notice.textContent = 'Please choose a department, doctor, date and time.';
        notice.classList.add('show');
        return;
    }
    const booking = {department: depSelect.value, doctor: docSelect.value, reason: document.getElementById('appointmentReason').value, date: selectedDate, time: selectedTime};
    sessionStorage.setItem('pendingAppointment', JSON.stringify(booking));
    window.location.href = 'login.html?next=appointment';
});
