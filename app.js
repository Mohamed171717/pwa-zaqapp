// filepath: pwa-app/app.js
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('./service-worker.js')
            .then(function(registration) {
                console.log('Service Worker registered with scope:', registration.scope);
            })
            .catch(function(error) {
                console.error('Service Worker registration failed:', error);
            });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const homeLink = document.getElementById('home-link');
    const aboutLink = document.getElementById('about-link');
    const contactLink = document.getElementById('contact-link');

    homeLink.addEventListener('click', function() {
        window.location.href = './index.html';
    });

    aboutLink.addEventListener('click', function() {
        window.location.href = './about.html';
    });

    contactLink.addEventListener('click', function() {
        window.location.href = './contact.html';
    });
});