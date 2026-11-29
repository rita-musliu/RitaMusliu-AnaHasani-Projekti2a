document.querySelectorAll('.password-toggle').forEach(button => button.addEventListener('click', () => {
    const input = button.parentElement.querySelector('input');
    input.type = input.type === 'password' ? 'text' : 'password';
    button.textContent = input.type === 'password' ? 'Show' : 'Hide';
}));
document.getElementById('loginForm').addEventListener('submit', event => {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const saved = JSON.parse(localStorage.getItem('medinovaUsers') || '[]');
    const user = saved.find(item => item.email === email && item.password === password);
    const notice = document.getElementById('loginNotice');
    notice.textContent = user ? 'You are signed in on this browser demo.' : 'Account not found. Check your details or register first.';
    notice.classList.add('show');
    if (user) {
        localStorage.setItem('medinovaCurrentUser', JSON.stringify({name:user.name,email:user.email}));
        if (new URLSearchParams(location.search).get('next') === 'appointment' && sessionStorage.getItem('pendingAppointment')) {
            notice.textContent = 'Signed in. Your appointment request is ready for the next step (demo only).';
        }
    }
});
