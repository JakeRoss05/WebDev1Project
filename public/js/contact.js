const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-form-status');

contactForm.addEventListener('submit', event => {
    event.preventDefault();
    contactStatus.textContent = 'This contact form is not connected to a message service yet.';
});

loadLayout()
    .then(() => loadSiteScript())
    .catch(error => {
        console.error('The site navigation could not be loaded.', error);
    });
