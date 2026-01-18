document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevents form from submitting normally
    window.location.href = 'onepadge.html'; // Replace with your target page
});


document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.querySelector('input[type="email"]').value.trim();
    const password = document.querySelector('input[type="password"]').value.trim();
    if (email && password) {
        window.location.href = 'onepadge.html';
    } else {
        alert('Please enter both email and password.');
    }
});

document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.querySelector('input[type="email"]').value.trim();
    const password = document.querySelector('input[type="password"]').value.trim();
    const remember = document.getElementById('remember').checked;
    if (email && password) {
        if (remember) {
            localStorage.setItem('savedEmail', email);
            localStorage.setItem('savedPassword', password);
        } else {
            localStorage.removeItem('savedEmail');
            localStorage.removeItem('savedPassword');
        }
        window.location.href = 'onepadge.html';
    } else {
        alert('Please enter both email and password.');
    }
});

// Autofill if saved
window.addEventListener('DOMContentLoaded', function() {
    const savedEmail = localStorage.getItem('savedEmail');
    const savedPassword = localStorage.getItem('savedPassword');
    if (savedEmail) document.querySelector('input[type="email"]').value = savedEmail;
    if (savedPassword) document.querySelector('input[type="password"]').value = savedPassword;
});

window.addEventListener('DOMContentLoaded', function() {
    const savedEmail = localStorage.getItem('savedEmail');
    const savedPassword = localStorage.getItem('savedPassword');
    if (savedEmail) document.querySelector('input[type="email"]').value = savedEmail;
    if (savedPassword) document.querySelector('input[type="password"]').value = savedPassword;
    if (savedEmail || savedPassword) document.getElementById('remember').checked = true;
});

document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.querySelector('input[type="email"]').value.trim();
    const password = document.querySelector('input[type="password"]').value.trim();
    const remember = document.getElementById('remember').checked;
    if (email && password) {
        if (remember) {
            localStorage.setItem('savedEmail', email);
            localStorage.setItem('savedPassword', password);
        } else {
            localStorage.removeItem('savedEmail');
            localStorage.removeItem('savedPassword');
        }
        window.location.href = 'onepadge.html';
    } else {
        alert('Please enter both email and password.');
    }
});