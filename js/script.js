/**
 * CyberSentinel AI - Main JavaScript
 * Cybersecurity LLM SaaS Platform
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize FAQ accordion
    initFaqAccordion();
    
    // Initialize use case tabs
    initUseCaseTabs();
    
    // Initialize pricing toggle
    initPricingToggle();
    
    // Add scroll animations
    initScrollAnimations();
});

/**
 * Mobile Menu Functionality
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    const ctaButtons = document.querySelector('.cta-buttons');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            
            // Create mobile menu if it doesn't exist
            if (!document.querySelector('.mobile-menu')) {
                const mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-menu';
                
                // Clone navigation
                const navClone = nav.cloneNode(true);
                mobileMenu.appendChild(navClone);
                
                // Clone CTA buttons
                const ctaClone = ctaButtons.cloneNode(true);
                mobileMenu.appendChild(ctaClone);
                
                // Add to header
                document.querySelector('.header').appendChild(mobileMenu);
            }
            
            // Toggle mobile menu visibility
            const mobileMenu = document.querySelector('.mobile-menu');
            mobileMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    document.addEventListener('click', function(e) {
        if (e.target.closest('.mobile-menu a')) {
            const mobileMenu = document.querySelector('.mobile-menu');
            const menuToggle = document.querySelector('.mobile-menu-toggle');
            
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        }
    });
}

/**
 * FAQ Accordion Functionality
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Check if this item is already active
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // If the clicked item wasn't active, make it active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Use Case Tabs Functionality
 */
function initUseCaseTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get the target tab
            const target = button.getAttribute('data-tab');
            
            // Activate the corresponding tab pane
            document.getElementById(target).classList.add('active');
        });
    });
}

/**
 * Pricing Toggle Functionality
 */
function initPricingToggle() {
    const pricingToggle = document.getElementById('pricing-toggle');
    const monthlyPrices = document.querySelectorAll('.amount.monthly');
    const annualPrices = document.querySelectorAll('.amount.annual');
    
    if (pricingToggle) {
        pricingToggle.addEventListener('change', function() {
            if (this.checked) {
                // Show annual prices
                monthlyPrices.forEach(price => price.style.display = 'none');
                annualPrices.forEach(price => price.style.display = 'inline');
            } else {
                // Show monthly prices
                monthlyPrices.forEach(price => price.style.display = 'inline');
                annualPrices.forEach(price => price.style.display = 'none');
            }
        });
    }
}

/**
 * Scroll Animations
 */
function initScrollAnimations() {
    // Add fade-in class to elements when they come into view
    const animateElements = document.querySelectorAll('.feature-card, .step, .testimonial-card, .pricing-card');
    
    // Create observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe elements
    animateElements.forEach(element => {
        observer.observe(element);
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Calculate header height for offset
                const headerHeight = document.querySelector('.header').offsetHeight;
                
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Form Validation (for future signup page)
 */
function validateForm(formId) {
    const form = document.getElementById(formId);
    
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            markInvalid(input, 'This field is required');
            isValid = false;
        } else if (input.type === 'email' && input.value && !isValidEmail(input.value)) {
            markInvalid(input, 'Please enter a valid email address');
            isValid = false;
        } else if (input.type === 'password' && input.value && !isStrongPassword(input.value)) {
            markInvalid(input, 'Password must be at least 8 characters with letters, numbers, and special characters');
            isValid = false;
        } else {
            clearInvalid(input);
        }
    });
    
    return isValid;
}

function markInvalid(input, message) {
    // Remove any existing error message
    clearInvalid(input);
    
    // Add error class to input
    input.classList.add('invalid');
    
    // Create and append error message
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.textContent = message;
    
    input.parentNode.appendChild(errorMessage);
}

function clearInvalid(input) {
    // Remove error class
    input.classList.remove('invalid');
    
    // Remove any existing error message
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isStrongPassword(password) {
    // At least 8 characters, with letters, numbers, and special characters
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    return passwordRegex.test(password);
}

/**
 * Demo Functionality (placeholder for Gemini API integration)
 */
function simulateAIResponse(prompt, responseElement) {
    // Show loading state
    responseElement.innerHTML = '<div class="loading-spinner"></div><p>Analyzing with Gemini AI...</p>';
    
    // Simulate API delay
    setTimeout(() => {
        // This would be replaced with actual Gemini API call
        const responses = {
            'threat': 'Based on our analysis, we\'ve detected potential SQL injection vulnerabilities in your web application. The attack patterns suggest a targeted approach rather than automated scanning. We recommend implementing prepared statements in your database queries and adding a web application firewall as immediate mitigation steps.',
            'vulnerability': 'Our scan detected 3 critical vulnerabilities in your system: CVE-2023-1234 (Apache Log4j), CVE-2023-5678 (OpenSSL), and an outdated WordPress installation. We recommend patching these immediately, starting with Log4j due to its remote code execution risk.',
            'compliance': 'Your current security controls are 78% aligned with NIST CSF and 65% with GDPR requirements. The most significant gaps are in data classification, access control documentation, and incident response testing. We recommend prioritizing these areas to improve compliance posture.',
            'default': 'I\'ve analyzed your security posture and identified several areas for improvement. The most critical findings include outdated software components, insufficient access controls, and limited logging capabilities. I recommend implementing a vulnerability management program and enhancing your security monitoring capabilities.'
        };
        
        // Determine which response to show based on the prompt
        let responseText = responses.default;
        if (prompt.toLowerCase().includes('threat')) {
            responseText = responses.threat;
        } else if (prompt.toLowerCase().includes('vulnerabilit')) {
            responseText = responses.vulnerability;
        } else if (prompt.toLowerCase().includes('compliance')) {
            responseText = responses.compliance;
        }
        
        // Display the response
        responseElement.innerHTML = `
            <div class="ai-response">
                <div class="ai-header">
                    <i class="fas fa-robot"></i>
                    <span>CyberSentinel AI Analysis</span>
                </div>
                <div class="ai-content">
                    <p>${responseText}</p>
                </div>
                <div class="ai-footer">
                    <span>Powered by Gemini API</span>
                    <button class="btn btn-sm">Save Report</button>
                </div>
            </div>
        `;
    }, 2000);
}
