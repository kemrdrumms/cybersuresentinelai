function checkAuthAndPlan() {
    // Check if user is authenticated
    const isAuthenticated = sessionStorage.getItem('userAuthenticated');
    const userPlan = sessionStorage.getItem('userPlan');
    
    if (!isAuthenticated || !userPlan) {
        window.location.href = 'signup.html';
        return false;
    }
    
    return {
        plan: userPlan,
        interactions: getInteractionsLimit(userPlan)
    };
}

function getInteractionsLimit(plan) {
    const limits = {
        'Entry': 2,
        'Premium': 100,
        'Enterprise': 500
    };
    return limits[plan] || 0;
}

// Add this to your chat interface page
document.addEventListener('DOMContentLoaded', function() {
    const authStatus = checkAuthAndPlan();
    if (!authStatus) return;

    // Initialize chat with user's plan details
    initializeChat(authStatus.plan, authStatus.interactions);
}); 