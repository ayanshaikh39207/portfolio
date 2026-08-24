// Theme Synchronization Subsystem
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const themeIcon = document.getElementById('theme-icon');

// Check for local storage preferences or default system match
const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
htmlElement.setAttribute('data-theme', currentTheme);
updateIcon(currentTheme);

themeToggleBtn.addEventListener('click', () => {
    let targetTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
    updateIcon(targetTheme);
});

function updateIcon(theme) {
    if (theme === 'dark') {
        // Switch to a Sun icon configuration
        themeIcon.innerHTML = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="18.36" x2="5.64" y2="19.78"></line><line x1="18.36" y1="4.22" x2="19.78" y2="5.64"></line>`;
    } else {
        // Switch to a Moon icon configuration
        themeIcon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
    }
}

// Form Communications Payload Handling
document.getElementById('secure-contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const clientName = document.getElementById('usr-name').value;
    const clientEmail = document.getElementById('usr-email').value;
    const clientMsg = document.getElementById('usr-msg').value;

    if(clientName && clientEmail && clientMsg) {
        // Professional visual feedback overlay
        alert(`Data stream verified. System simulated message extraction for: ${clientName}. Ready for backend service insertion (like Formspree or EmailJS).`);
        this.reset();
    }
});