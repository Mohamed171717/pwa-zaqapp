// filepath: pwa-app/app.js
// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(reg => console.log('Service Worker registered', reg))
      .catch(err => console.error('Service Worker registration failed', err));
  });
}

function fetchPosts() {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
        .then(response => response.json())
        .then(posts => {
            const postsDiv = document.getElementById('posts');
            postsDiv.innerHTML = posts.map(post =>
                `<div style="background:#20242c;padding:1em;margin:1em 0;border-radius:8px;">
                    <h3 style="color:#b7b7cc;">${post.title}</h3>
                    <p style="color:#eeeef1;">${post.body}</p>
                </div>`
            ).join('');
        })
        .catch(() => {
            showOfflineMessage();
        });
}

function showOfflineMessage() {
    const offlineMsg = document.getElementById('offline-message');
    if (offlineMsg) offlineMsg.style.display = 'block';
}

function hideOfflineMessage() {
    const offlineMsg = document.getElementById('offline-message');
    if (offlineMsg) offlineMsg.style.display = 'none';
}

window.addEventListener('online', hideOfflineMessage);
window.addEventListener('offline', showOfflineMessage);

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

    fetchPosts();
    if (!navigator.onLine) showOfflineMessage();
});