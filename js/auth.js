function checkAuth() {
    // Check if user is logged in (you'll implement proper auth later)
    const isAuthenticated = sessionStorage.getItem('userAuthenticated');
    const currentPlan = sessionStorage.getItem('userPlan');
    
    if (!isAuthenticated) {
        // Redirect to signup if not authenticated
        window.location.href = 'signup.html';
        return false;
    }
    
    return true;
}

function initializeChat() {
    const plan = sessionStorage.getItem('userPlan') || 'Entry';
    const interactionsLeft = {
        'Entry': 2,
        'Premium': 100,
        'Enterprise': 500
    }[plan] || 2;
    
    // Update UI with plan details
    document.getElementById('current-plan').textContent = plan;
    document.getElementById('interactions-count').textContent = interactionsLeft;
    
    // Disable compliance bot for Entry plan
    if (plan === 'Entry') {
        const complianceButton = document.querySelector('[data-bot="compliance"]');
        complianceButton.disabled = true;
        complianceButton.title = 'Upgrade to Premium for Compliance Assistant';
        complianceButton.classList.add('disabled');
    }
} 