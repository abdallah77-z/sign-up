document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const code = document.getElementById('otp').value.trim();
    if (code) {
        window.location.href = 'truecodehtml.html';
    } else {
        alert('Please enter the verification code.');
    }
});