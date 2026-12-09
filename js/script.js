const nav=document.querySelector('nav');
const toggleBtn = document.createElement('button');
toggleBtn.textContent = '🌙 Dark Mode';
nav.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️Light Mode';
    } else {
        toggleBtn.textContent = '🌙 Dark Mode';
    }
});