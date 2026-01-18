document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.querySelector('input[type="email"]').value.trim();
    if (email) {
        window.location.href = 'htmlsendcoderest.html';
    } else {
        alert('Please enter your email.');
    }
});