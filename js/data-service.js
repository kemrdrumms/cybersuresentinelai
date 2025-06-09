// Data Service for managing dashboard and chat data
class DataService {
    constructor() {
        this.dashboardData = {
            totalThreats: 0,
            activeAlerts: 0,
            resolvedThreats: 0,
            threatTrends: [],
            recentAlerts: [],
            systemHealth: {
                cpu: 0,
                memory: 0,
                storage: 0,
                network: 0
            }
        };

        this.chatData = {
            conversationHistory: [],
            activeThreats: [],
            recommendedActions: [],
            threatLevel: 'low'
        };

        // Initialize WebSocket connection
        this.initializeWebSocket();
    }

    // Initialize WebSocket connection for real-time updates
    initializeWebSocket() {
        this.ws = new WebSocket('wss://your-backend-url/ws');
        
        this.ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            this.handleWebSocketMessage(data);
        };

        this.ws.onclose = () => {
            // Attempt to reconnect after 5 seconds
            setTimeout(() => this.initializeWebSocket(), 5000);
        };
    }

    // Handle incoming WebSocket messages
    handleWebSocketMessage(data) {
        switch (data.type) {
            case 'dashboard_update':
                this.updateDashboardData(data.payload);
                break;
            case 'chat_update':
                this.updateChatData(data.payload);
                break;
            case 'threat_alert':
                this.handleThreatAlert(data.payload);
                break;
        }
    }

    // Update dashboard data
    updateDashboardData(data) {
        this.dashboardData = {
            ...this.dashboardData,
            ...data
        };
        this.notifyDashboardSubscribers();
    }

    // Update chat data
    updateChatData(data) {
        this.chatData = {
            ...this.chatData,
            ...data
        };
        this.notifyChatSubscribers();
    }

    // Handle new threat alerts
    handleThreatAlert(alert) {
        // Update dashboard data
        this.dashboardData.activeAlerts++;
        this.dashboardData.recentAlerts.unshift(alert);
        if (this.dashboardData.recentAlerts.length > 10) {
            this.dashboardData.recentAlerts.pop();
        }

        // Update chat data if relevant
        if (alert.severity === 'high' || alert.severity === 'critical') {
            this.chatData.activeThreats.push(alert);
            this.chatData.threatLevel = alert.severity;
        }

        this.notifyDashboardSubscribers();
        this.notifyChatSubscribers();
    }

    // Subscribers for real-time updates
    dashboardSubscribers = new Set();
    chatSubscribers = new Set();

    // Subscribe to dashboard updates
    subscribeToDashboard(callback) {
        this.dashboardSubscribers.add(callback);
        // Immediately send current data
        callback(this.dashboardData);
    }

    // Subscribe to chat updates
    subscribeToChat(callback) {
        this.chatSubscribers.add(callback);
        // Immediately send current data
        callback(this.chatData);
    }

    // Notify dashboard subscribers
    notifyDashboardSubscribers() {
        this.dashboardSubscribers.forEach(callback => {
            callback(this.dashboardData);
        });
    }

    // Notify chat subscribers
    notifyChatSubscribers() {
        this.chatSubscribers.forEach(callback => {
            callback(this.chatData);
        });
    }

    // Get current dashboard data
    getDashboardData() {
        return this.dashboardData;
    }

    // Get current chat data
    getChatData() {
        return this.chatData;
    }

    // Add new chat message
    addChatMessage(message) {
        this.chatData.conversationHistory.push(message);
        this.notifyChatSubscribers();
    }

    // Update system health metrics
    updateSystemHealth(metrics) {
        this.dashboardData.systemHealth = {
            ...this.dashboardData.systemHealth,
            ...metrics
        };
        this.notifyDashboardSubscribers();
    }

    // Update threat trends
    updateThreatTrends(trends) {
        this.dashboardData.threatTrends = trends;
        this.notifyDashboardSubscribers();
    }
}

// Create singleton instance
const dataService = new DataService();
export default dataService; 