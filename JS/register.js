document.querySelectorAll('.password-toggle').forEach(button => button.addEventListener('click', () => {
    const input = button.parentElement.querySelector('input');
    input.type = input.type === 'password' ? 'text' : 'password';
    button.textContent = input.type === 'password' ? 'Show' : 'Hide';
}));
document.getElementById('registerForm').addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim().toLowerCase();
    const phone = document.getElementById('registerPhone').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('confirmPassword').value;
    const notice = document.getElementById('registerNotice');
    if (password !== confirm) {
        notice.textContent = 'The passwords do not match.';
        notice.classList.add('show');
        return;
    }
    const users = JSON.parse(localStorage.getItem('medinovaUsers') || '[]');
    if (users.some(user => user.email === email)) {
        notice.textContent = 'An account with this email already exists.';
        notice.classList.add('show');
        return;
    }
    users.push({name,email,phone,password});
    localStorage.setItem('medinovaUsers', JSON.stringify(users));
    notice.textContent = 'Your account has been created in this browser demo. You can now sign in.';
    notice.classList.add('show');
    event.target.reset();
});
