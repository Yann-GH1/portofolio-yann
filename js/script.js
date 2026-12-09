const nav=document.querySelector('nav');
const toggleBtn = document.createElement('button');
toggleBtn.textContent = '🌙 Dark Mode';
nav.appendChild(toggleBtn);

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    toggleBtn.textContent = '☀️Light Mode';
}

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️Light Mode';
        localStorage.setItem('theme', 'dark')
    } else {
        toggleBtn.textContent = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
    }
});