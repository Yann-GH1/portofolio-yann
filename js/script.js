const nav=document.querySelector('nav');
const toggleBtn = document.createElement('button');
toggleBtn.textContent = '🌙 Dark Mode';
nav.appendChild(toggleBtn);

if (localStorage.getItem('theme') === 'dark') {
    toggleBtn.textContent = '☀️Light Mode';
}

toggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark-mode');

    if (document.documentElement.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️Light Mode';
        localStorage.setItem('theme', 'dark')
    } else {
        toggleBtn.textContent = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
    }
});

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entris) =>{
    entris.forEach(entry => {
       if (entry.isIntersecting) {
           entry.target.classList.add('visible');
       }
    })
}, { threshold: 0.2 });

sections.forEach(sections => {
    observer.observe(sections)
});