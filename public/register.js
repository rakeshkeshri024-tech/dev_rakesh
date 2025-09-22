document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    const messageElement = document.getElementById('message');

    registerForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = registerForm.email.value;
        const password = registerForm.password.value;

        fetch('/api/auth/register', {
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
                registerForm.reset();
            }
        })
        .catch(err => console.error(err));
    });
});