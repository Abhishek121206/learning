// Authentication JavaScript

const API_BASE = '/api/auth';

// Handle registration form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const messageDiv = document.getElementById('message');
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      });
      
      const data = await response.json();
      
      if (data.success) {
        showMessage(messageDiv, 'Registration successful! Redirecting to login...', 'success');
        setTimeout(() => {
          window.location.href = '/login.html';
        }, 1500);
      } else {
        showMessage(messageDiv, data.message || 'Registration failed', 'error');
      }
    } catch (error) {
      console.error('Error:', error);
      showMessage(messageDiv, 'Server error. Please try again.', 'error');
    }
  });
}

// Handle login form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const messageDiv = document.getElementById('message');
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(data.data));
        showMessage(messageDiv, 'Login successful! Redirecting to dashboard...', 'success');
        setTimeout(() => {
          window.location.href = '/dashboard.html';
        }, 1500);
      } else {
        showMessage(messageDiv, data.message || 'Login failed', 'error');
      }
    } catch (error) {
      console.error('Error:', error);
      showMessage(messageDiv, 'Server error. Please try again.', 'error');
    }
  });
}

// Helper function to show messages
function showMessage(element, text, type) {
  element.textContent = text;
  element.className = `message ${type}`;
}

// Check if user is already logged in
function checkAuth() {
  const user = localStorage.getItem('user');
  if (user) {
    return true;
  }
  return false;
}
