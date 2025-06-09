// Admin Authentication Handler
async function handleAdminLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const twoFactor = document.getElementById('two-factor').value;
    const errorMessage = document.getElementById('error-message');
    
    try {
        // Show loading state
        const submitButton = event.target.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
        submitButton.disabled = true;
        
        // Hash the password client-side before sending
        const hashedPassword = await hashPassword(password);
        
        // Send authentication request
        const response = await fetch('/api/admin/auth', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username,
                password: hashedPassword,
                twoFactor
            })
        });
        
        if (!response.ok) {
            throw new Error('Authentication failed');
        }
        
        const data = await response.json();
        
        // Store the admin token securely
        localStorage.setItem('adminToken', data.token);
        
        // Redirect to admin dashboard
        window.location.href = '/admin-dashboard.html';
        
    } catch (error) {
        errorMessage.textContent = 'Invalid credentials. Please try again.';
        errorMessage.style.display = 'block';
        
        // Reset button state
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Clear sensitive fields
        document.getElementById('password').value = '';
        document.getElementById('two-factor').value = '';
    }
}

// Password hashing function
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

// Check if user is already logged in
function checkAdminAuth() {
    const token = localStorage.getItem('adminToken');
    if (token) {
        // Verify token validity
        fetch('/api/admin/verify', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => {
            if (response.ok) {
                window.location.href = '/admin-dashboard.html';
            } else {
                localStorage.removeItem('adminToken');
            }
        })
        .catch(() => {
            localStorage.removeItem('adminToken');
        });
    }
}

// Add event listeners
document.addEventListener('DOMContentLoaded', () => {
    checkAdminAuth();
    
    // Add input validation
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            document.getElementById('error-message').style.display = 'none';
        });
    });
    
    // Prevent form resubmission
    if (window.history.replaceState) {
        window.history.replaceState(null, null, window.location.href);
    }
});

// Add this to admin protected pages
if (document.querySelector('.admin-dashboard')) {
    checkAdminAuth();
} 