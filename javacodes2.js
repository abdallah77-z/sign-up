document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    window.location.href = 'onepadge.html';
});


document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.querySelector('input[type="text"]')?.value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const password = document.querySelectorAll('input[type="password"]')[0].value.trim();
    const confirmPassword = document.querySelectorAll('input[type="password"]')[1].value.trim();

    if (name && email && password && confirmPassword && password === confirmPassword) {
        window.location.href = 'onepadge.html';
    } else {
        alert('Please fill in all fields and make sure passwords match.');
    }
});