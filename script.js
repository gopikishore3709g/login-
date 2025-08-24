// Simple authentication using localStorage

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    if (localStorage.getItem('user_' + username)) {
        showMessage('Username already exists!');
        return;
    }
    localStorage.setItem('user_' + username, password);
    showMessage('Registration successful! You can now login.');
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const storedPassword = localStorage.getItem('user_' + username);
    if (storedPassword && storedPassword === password) {
        localStorage.setItem('loggedIn', 'true');
        window.location.href = 'secure.html';
    } else {
        showMessage('Invalid username or password!');
    }
});

function showMessage(msg) {
    document.getElementById('message').textContent = msg;
}
