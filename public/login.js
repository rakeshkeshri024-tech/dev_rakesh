document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const messageElement = document.getElementById('message');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = loginForm.email.value;
        const password = loginForm.password.value;

        fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                messageElement.textContent = data.error;
                messageElement.style.color = 'red';
            } else {
                messageElement.textContent = data.message;
                messageElement.style.color = 'green';
                // लॉगिन सफल होने पर एडमिन पेज पर भेजें
                window.location.href = '/admin.html';
            }
        })
        .catch(err => console.error(err));
    });
});