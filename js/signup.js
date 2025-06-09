/**
 * CyberSentinel AI - Signup Page JavaScript
 * Cybersecurity LLM SaaS Platform
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize signup/login tabs
    initSignupTabs();
    
    // Initialize password toggles
    initPasswordToggles();
    
    // Initialize password strength meter
    initPasswordStrength();
    
    // Initialize form validation
    initFormValidation();
    
    // Initialize social signup buttons (placeholder functionality)
    initSocialButtons();

    let selectedPlan = null;

    // Handle plan selection
    document.querySelectorAll('.plan-card').forEach(card => {
        card.addEventListener('click', function() {
            selectedPlan = this.dataset.plan;
            document.querySelectorAll('.plan-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            document.getElementById('signup-form').style.display = 'block';
            document.getElementById('signup-form').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Handle form submission
    document.getElementById('signup-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const selectedPlan = sessionStorage.getItem('selectedPlan');
        const email = document.getElementById('email').value;
        
        // Store auth data
        sessionStorage.setItem('userAuthenticated', 'true');
        sessionStorage.setItem('userPlan', selectedPlan);
        sessionStorage.setItem('userEmail', email);
        
        // Redirect to chat interface
        window.location.href = 'chat-interface.html';
    });
});

/**
 * Signup/Login Tab Functionality
 */
function initSignupTabs() {
    const tabButtons = document.querySelectorAll('.signup-tab');
    const forms = document.querySelectorAll('.signup-form');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and forms
            tabButtons.forEach(btn => btn.classList.remove('active'));
            forms.forEach(form => form.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get the target form
            const target = button.getAttribute('data-tab');
            
            // Activate the corresponding form
            if (target === 'signup') {
                document.getElementById('signup-form').classList.add('active');
            } else if (target === 'login') {
                document.getElementById('login-form').classList.add('active');
            }
        });
    });
}

/**
 * Password Toggle Functionality
 */
function initPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.password-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const passwordInput = button.previousElementSibling;
            const icon = button.querySelector('i');
            
            // Toggle password visibility
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

/**
 * Password Strength Meter
 */
function initPasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthMeter = document.querySelector('.strength-meter-fill');
    const strengthText = document.querySelector('.strength-text span');
    
    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            const password = passwordInput.value;
            const strength = calculatePasswordStrength(password);
            
            // Update strength meter
            strengthMeter.setAttribute('data-strength', strength);
            
            // Update strength text
            const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
            strengthText.textContent = strengthLabels[strength];
            
            // Update text color
            const strengthColors = ['#E74C3C', '#F39C12', '#3498DB', '#2ECC71'];
            strengthText.style.color = strengthColors[strength];
        });
    }
}

/**
 * Calculate Password Strength
 * @param {string} password - The password to evaluate
 * @returns {number} - Strength level (0-3)
 */
function calculatePasswordStrength(password) {
    // Start with a score of 0
    let score = 0;
    
    // If password is empty, return 0
    if (!password) return score;
    
    // Add points for length
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    
    // Add points for complexity
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    
    // Normalize score to 0-3 range
    return Math.min(Math.floor(score / 2), 3);
}

/**
 * Form Validation
 */
function initFormValidation() {
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateSignupForm()) {
                // Simulate form submission
                simulateFormSubmission(signupForm, 'signup');
            }
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateLoginForm()) {
                // Simulate form submission
                simulateFormSubmission(loginForm, 'login');
            }
        });
    }
}

/**
 * Validate Signup Form
 * @returns {boolean} - Whether the form is valid
 */
function validateSignupForm() {
    let isValid = true;
    
    // Full Name validation
    const fullname = document.getElementById('fullname');
    if (!fullname.value.trim()) {
        markInvalid(fullname, 'Please enter your full name');
        isValid = false;
    } else {
        clearInvalid(fullname);
    }
    
    // Email validation
    const email = document.getElementById('email');
    if (!email.value.trim()) {
        markInvalid(email, 'Please enter your email address');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        markInvalid(email, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearInvalid(email);
    }
    
    // Password validation
    const password = document.getElementById('password');
    if (!password.value) {
        markInvalid(password, 'Please create a password');
        isValid = false;
    } else if (calculatePasswordStrength(password.value) < 2) {
        markInvalid(password, 'Please create a stronger password');
        isValid = false;
    } else {
        clearInvalid(password);
    }
    
    // Industry validation
    const industry = document.getElementById('industry');
    if (industry.value === '') {
        markInvalid(industry, 'Please select your industry');
        isValid = false;
    } else {
        clearInvalid(industry);
    }
    
    // Terms validation
    const terms = document.getElementById('terms');
    if (!terms.checked) {
        markInvalid(terms, 'You must agree to the Terms of Service and Privacy Policy');
        isValid = false;
    } else {
        clearInvalid(terms);
    }
    
    return isValid;
}

/**
 * Validate Login Form
 * @returns {boolean} - Whether the form is valid
 */
function validateLoginForm() {
    let isValid = true;
    
    // Email validation
    const email = document.getElementById('login-email');
    if (!email.value.trim()) {
        markInvalid(email, 'Please enter your email address');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        markInvalid(email, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearInvalid(email);
    }
    
    // Password validation
    const password = document.getElementById('login-password');
    if (!password.value) {
        markInvalid(password, 'Please enter your password');
        isValid = false;
    } else {
        clearInvalid(password);
    }
    
    return isValid;
}

/**
 * Mark form field as invalid
 * @param {HTMLElement} element - The form element
 * @param {string} message - Error message
 */
function markInvalid(element, message) {
    // Add invalid class to element
    element.classList.add('invalid');
    
    // Remove any existing error message
    const existingError = element.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error message element
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.textContent = message;
    
    // Special case for checkbox
    if (element.type === 'checkbox') {
        element.parentNode.appendChild(errorMessage);
    } else {
        // Insert after the element or its container
        if (element.parentNode.classList.contains('password-input')) {
            element.parentNode.parentNode.appendChild(errorMessage);
        } else {
            element.parentNode.appendChild(errorMessage);
        }
    }
}

/**
 * Clear invalid state from form field
 * @param {HTMLElement} element - The form element
 */
function clearInvalid(element) {
    // Remove invalid class
    element.classList.remove('invalid');
    
    // Remove error message
    let container = element.parentNode;
    
    // Special case for password input
    if (container.classList.contains('password-input')) {
        container = container.parentNode;
    }
    
    const errorMessage = container.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Whether the email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Simulate form submission (for demo purposes)
 * @param {HTMLFormElement} form - The form being submitted
 * @param {string} type - 'signup' or 'login'
 */
function simulateFormSubmission(form, type) {
    // Disable form
    const inputs = form.querySelectorAll('input, select, button');
    inputs.forEach(input => input.disabled = true);
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    
    // Simulate API call delay
    setTimeout(() => {
        // This would be replaced with actual API call to backend
        if (type === 'signup') {
            // Redirect to dashboard or show success message
            window.location.href = 'index.html?signup=success';
        } else {
            // Redirect to dashboard
            window.location.href = 'index.html?login=success';
        }
    }, 2000);
}

/**
 * Initialize Social Signup/Login Buttons
 */
function initSocialButtons() {
    const socialButtons = document.querySelectorAll('.social-btn');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', () => {
            // This would be replaced with actual OAuth implementation
            const provider = button.classList.contains('google') ? 'Google' : 'GitHub';
            
            // Show loading state
            const originalHTML = button.innerHTML;
            button.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Connecting...`;
            button.disabled = true;
            
            // Simulate OAuth flow
            setTimeout(() => {
                alert(`${provider} authentication would happen here. This is a placeholder for the Gemini API backend integration.`);
                
                // Reset button
                button.innerHTML = originalHTML;
                button.disabled = false;
            }, 1500);
        });
    });
}

/**
 * Gemini API Integration (placeholder for backend connection)
 * This would be implemented in step 5 of the project
 */
function connectToGeminiAPI() {
    // This is a placeholder for the actual Gemini API integration
    console.log('Gemini API integration will be implemented in the next step');
    
    // The actual implementation would include:
    // 1. Authentication with Gemini API
    // 2. Sending security data for analysis
    // 3. Receiving and processing AI-generated insights
    // 4. Displaying results to the user
}
