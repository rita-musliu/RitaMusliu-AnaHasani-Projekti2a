document.getElementById('contactForm').addEventListener('submit', event => {
    event.preventDefault();
    document.getElementById('contactNotice').classList.add('show');
    event.target.reset();
});
document.querySelectorAll('.faq-question').forEach(button => button.addEventListener('click', () => {
    button.parentElement.classList.toggle('open');
}));
