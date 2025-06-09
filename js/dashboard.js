/**
 * CyberSentinel AI - Dashboard JavaScript
 * Cybersecurity LLM SaaS Platform
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize user dropdown
    initUserDropdown();
    
    // Initialize sidebar navigation
    initSidebarNav();
    
    // Initialize vulnerability chart
    initVulnerabilityChart();
    
    // Initialize security score animation
    initSecurityScoreAnimation();
    
    // Initialize demo analysis tools
    initAnalysisTools();
});

/**
 * Mobile Menu Functionality
 */
function initMobileMenu() {
    const menuToggle = document.createElement('div');
    menuToggle.className = 'mobile-menu-toggle';
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    document.body.appendChild(menuToggle);

    const sidebar = document.querySelector('.user-sidebar');
    let menuOpen = false;

    menuToggle.addEventListener('click', () => {
        menuOpen = !menuOpen;
        sidebar.classList.toggle('active');
        menuToggle.innerHTML = menuOpen ? 
            '<i class="fas fa-times"></i>' : 
            '<i class="fas fa-bars"></i>';
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (menuOpen && 
            !sidebar.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            menuOpen = false;
            sidebar.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

/**
 * User Dropdown Functionality
 */
function initUserDropdown() {
    const userInfo = document.querySelector('.user-info');
    const userDropdown = document.querySelector('.user-dropdown');
    
    if (userInfo && userDropdown) {
        userInfo.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        });
        
        document.addEventListener('click', function() {
            if (userDropdown.classList.contains('show')) {
                userDropdown.classList.remove('show');
            }
        });
    }
}

/**
 * Sidebar Navigation Functionality
 */
function initSidebarNav() {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // If on mobile, close sidebar
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth < 768 && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
                document.querySelector('.mobile-menu-toggle').classList.remove('active');
            }
        });
    });
}

/**
 * Vulnerability Chart Initialization
 */
function initVulnerabilityChart() {
    const ctx = document.getElementById('vulnerabilityChart');
    
    if (ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Critical', 'High', 'Medium', 'Low', 'Remediated'],
                datasets: [{
                    data: [3, 5, 7, 13, 15],
                    backgroundColor: [
                        '#E74C3C', // Critical - Red
                        '#E67E22', // High - Dark Orange
                        '#F39C12', // Medium - Orange
                        '#2ECC71', // Low - Green
                        '#95A5A6'  // Remediated - Gray
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            boxWidth: 12,
                            padding: 15,
                            font: {
                                size: 11
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.raw || 0;
                                const total = context.dataset.data.reduce((acc, data) => acc + data, 0);
                                const percentage = Math.round((value / total) * 100);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }
}

/**
 * Security Score Animation
 */
function initSecurityScoreAnimation() {
    const scoreCircle = document.querySelector('.score-circle');
    
    if (scoreCircle) {
        const score = parseInt(scoreCircle.getAttribute('data-score'));
        const circle = document.querySelector('.circle');
        
        if (circle) {
            // Animate the circle fill
            setTimeout(() => {
                circle.style.transition = 'stroke-dasharray 1.5s ease-in-out';
                circle.setAttribute('stroke-dasharray', `${score}, 100`);
            }, 500);
        }
    }
}

/**
 * Initialize Analysis Tools
 */
function initAnalysisTools() {
    // Threat Detection Tool
    const threatForm = document.getElementById('threat-detection-form');
    if (threatForm) {
        threatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('threat-input').value;
            const resultContainer = document.getElementById('threat-results');
            
            // Use the Gemini API integration from gemini-api.js
            if (window.CyberSentinelAPI) {
                window.CyberSentinelAPI.performCybersecurityAnalysis('threat_detection', input, resultContainer);
            } else {
                resultContainer.innerHTML = `
                    <div class="error-container">
                        <i class="fas fa-exclamation-triangle"></i>
                        <h3>API Error</h3>
                        <p>The Gemini API integration is not available. Please check your connection.</p>
                    </div>
                `;
            }
        });
    }
    
    // Vulnerability Assessment Tool
    const vulnForm = document.getElementById('vulnerability-assessment-form');
    if (vulnForm) {
        vulnForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('vulnerability-input').value;
            const resultContainer = document.getElementById('vulnerability-results');
            
            // Use the Gemini API integration from gemini-api.js
            if (window.CyberSentinelAPI) {
                window.CyberSentinelAPI.performCybersecurityAnalysis('vulnerability_assessment', input, resultContainer);
            } else {
                resultContainer.innerHTML = `
                    <div class="error-container">
                        <i class="fas fa-exclamation-triangle"></i>
                        <h3>API Error</h3>
                        <p>The Gemini API integration is not available. Please check your connection.</p>
                    </div>
                `;
            }
        });
    }
    
    // Compliance Analysis Tool
    const complianceForm = document.getElementById('compliance-analysis-form');
    if (complianceForm) {
        complianceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('compliance-input').value;
            const framework = document.getElementById('compliance-framework').value;
            const resultContainer = document.getElementById('compliance-results');
            
            // Use the Gemini API integration from gemini-api.js
            if (window.CyberSentinelAPI) {
                window.CyberSentinelAPI.performCybersecurityAnalysis('compliance_analysis', input, resultContainer, { framework });
            } else {
                resultContainer.innerHTML = `
                    <div class="error-container">
                        <i class="fas fa-exclamation-triangle"></i>
                        <h3>API Error</h3>
                        <p>The Gemini API integration is not available. Please check your connection.</p>
                    </div>
                `;
            }
        });
    }
    
    // Security Chat
    const chatForm = document.getElementById('security-chat-form');
    if (chatForm) {
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('chat-input').value;
            if (!input.trim()) return;
            
            const chatContainer = document.getElementById('chat-messages');
            
            // Use the Gemini API integration from gemini-api.js
            if (window.CyberSentinelAPI) {
                window.CyberSentinelAPI.handleSecurityChatMessage(input, chatContainer);
            } else {
                // Add user message
                const userMessage = document.createElement('div');
                userMessage.className = 'chat-message user';
                userMessage.innerHTML = `
                    <div class="message-content">
                        <p>${input}</p>
                    </div>
                    <div class="message-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                `;
                chatContainer.appendChild(userMessage);
                
                // Clear input
                document.getElementById('chat-input').value = '';
                
                // Add error message
                const errorMessage = document.createElement('div');
                errorMessage.className = 'chat-message bot';
                errorMessage.innerHTML = `
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-content">
                        <p>I'm sorry, the Gemini API integration is not available. Please check your connection.</p>
                    </div>
                `;
                chatContainer.appendChild(errorMessage);
                
                // Scroll to bottom
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }
        });
    }
}

/**
 * Widget Action Buttons
 */
document.addEventListener('click', function(e) {
    // Handle widget action buttons
    if (e.target.closest('.widget-actions .btn-icon')) {
        const widget = e.target.closest('.widget');
        if (widget) {
            // Create dropdown menu
            let dropdown = widget.querySelector('.widget-dropdown');
            
            if (!dropdown) {
                dropdown = document.createElement('div');
                dropdown.className = 'widget-dropdown';
                dropdown.innerHTML = `
                    <ul>
                        <li><a href="#"><i class="fas fa-sync-alt"></i> Refresh</a></li>
                        <li><a href="#"><i class="fas fa-expand"></i> Expand</a></li>
                        <li><a href="#"><i class="fas fa-cog"></i> Settings</a></li>
                    </ul>
                `;
                widget.querySelector('.widget-header').appendChild(dropdown);
            } else {
                dropdown.remove();
            }
            
            e.stopPropagation();
        }
    }
    
    // Close widget dropdowns when clicking elsewhere
    const dropdowns = document.querySelectorAll('.widget-dropdown');
    if (dropdowns.length > 0 && !e.target.closest('.widget-dropdown') && !e.target.closest('.widget-actions .btn-icon')) {
        dropdowns.forEach(dropdown => dropdown.remove());
    }
});

/**
 * Handle Quick Tour Button
 */
document.addEventListener('click', function(e) {
    if (e.target.closest('.welcome-actions .btn-primary')) {
        // Simulate a quick tour
        alert('In a real implementation, this would start an interactive tour of the dashboard features.');
    }
});

/**
 * Handle Documentation Button
 */
document.addEventListener('click', function(e) {
    if (e.target.closest('.welcome-actions .btn-secondary')) {
        // Simulate opening documentation
        alert('In a real implementation, this would open the documentation page.');
    }
});

/**
 * Handle View Detailed Report Button
 */
document.addEventListener('click', function(e) {
    if (e.target.closest('.score-footer .btn-outline')) {
        // Simulate viewing detailed report
        alert('In a real implementation, this would open a detailed security score report.');
    }
});

/**
 * Window Resize Handler
 */
window.addEventListener('resize', function() {
    // Adjust UI based on window size
    if (window.innerWidth >= 768) {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.remove('active');
        }
        
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        if (menuToggle) {
            menuToggle.classList.remove('active');
        }
    }
});

class DashboardManager {
    constructor() {
        this.userData = null;
        this.newsFeeds = {
            threats: [],
            industry: [],
            compliance: []
        };
        this.initializeUI();
        this.loadUserData();
        this.loadNewsFeeds();
        this.initializeBotSelector();
    }

    initializeUI() {
        // Profile editing
        document.getElementById('editProfile').addEventListener('click', () => this.showProfileModal());
        document.getElementById('cancelEdit').addEventListener('click', () => this.hideProfileModal());
        document.getElementById('profileForm').addEventListener('submit', (e) => this.saveProfile(e));
        
        // Chat navigation
        document.getElementById('startChat').addEventListener('click', () => this.navigateToChat());
        
        // Plan upgrade
        document.getElementById('upgradePlan').addEventListener('click', () => this.showUpgradeOptions());
    }

    async loadUserData() {
        // In production, this would be an API call
        const userData = localStorage.getItem('userData');
        if (userData) {
            this.userData = JSON.parse(userData);
            this.updateUIWithUserData();
        }
    }

    async loadNewsFeeds() {
        try {
            // Simulate API calls to news services
            const feeds = await this.fetchNewsFeeds();
            this.updateNewsUI(feeds);
        } catch (error) {
            console.error('Error loading news feeds:', error);
            this.showError('Failed to load news updates');
        }
    }

    async fetchNewsFeeds() {
        // This would be replaced with actual API calls
        // Simulated response for demonstration
        return {
            threats: [
                {
                    title: 'New Ransomware Variant Detected',
                    description: 'A new strain of ransomware targeting healthcare institutions...',
                    timestamp: new Date().toISOString()
                }
            ],
            industry: [
                {
                    title: 'Zero Trust Architecture Adoption Rises',
                    description: 'Enterprise adoption of Zero Trust security models increased by 300%...',
                    timestamp: new Date().toISOString()
                }
            ],
            compliance: [
                {
                    title: 'GDPR Update 2024',
                    description: 'New GDPR guidelines for AI systems announced...',
                    timestamp: new Date().toISOString()
                }
            ]
        };
    }

    updateNewsUI(feeds) {
        Object.keys(feeds).forEach(feedType => {
            const container = document.getElementById(`${feedType}Updates`);
            container.innerHTML = feeds[feedType].map(item => this.createNewsItem(item)).join('');
        });
    }

    createNewsItem(item) {
        return `
            <div class="news-item">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="timestamp">${new Date(item.timestamp).toLocaleString()}</div>
            </div>
        `;
    }

    showProfileModal() {
        const modal = document.getElementById('profileModal');
        modal.style.display = 'flex';
    }

    hideProfileModal() {
        const modal = document.getElementById('profileModal');
        modal.style.display = 'none';
    }

    async saveProfile(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const updates = {
            displayName: formData.get('displayName'),
            // Handle avatar upload in production
        };

        try {
            // In production, this would be an API call
            localStorage.setItem('userData', JSON.stringify({
                ...this.userData,
                ...updates
            }));
            
            this.hideProfileModal();
            this.loadUserData();
        } catch (error) {
            console.error('Error saving profile:', error);
            this.showError('Failed to save profile changes');
        }
    }

    navigateToChat() {
        window.location.href = 'chat.html';
    }

    showUpgradeOptions() {
        // Implement upgrade flow
        window.location.href = 'pricing.html';
    }

    showError(message) {
        // Implement error notification
        alert(message);
    }

    initializeBotSelector() {
        const botOptions = document.querySelectorAll('.bot-option');
        botOptions.forEach(option => {
            option.addEventListener('click', () => {
                // Remove active class from all options
                botOptions.forEach(opt => opt.classList.remove('active'));
                // Add active class to clicked option
                option.classList.add('active');
                // Update current bot
                this.currentBot = option.dataset.bot;
                // You can add additional logic here for switching between bots
            });
        });
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.dashboardManager = new DashboardManager();
    initializeMobileMenu();
});
