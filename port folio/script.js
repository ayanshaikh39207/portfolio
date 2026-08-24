// Handle Contact Form Submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Grab input values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simple validation feedback (You can hook this up to Formspree or EmailJS later)
    if(name && email && message) {
        alert(`Thank you, ${name}! Your message has been simulated as sent. (Connect a backend or form handler to receive emails live!)`);
        this.reset();
    }
});