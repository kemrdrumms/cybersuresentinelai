import dataService from './data-service.js';

class ChatInterface {
    constructor() {
        this.initializeChat();
        this.setupEventListeners();
    }

    initializeChat() {
        // Subscribe to chat updates
        dataService.subscribeToChat((data) => {
            this.updateChatUI(data);
        });
    }

    setupEventListeners() {
        const chatForm = document.getElementById('chat-form');
        const messageInput = document.getElementById('message-input');

        chatForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleMessageSubmit(messageInput.value);
            messageInput.value = '';
        });
    }

    updateChatUI(data) {
        // Update threat level indicator
        this.updateThreatLevel(data.threatLevel);
        
        // Update active threats
        this.updateActiveThreats(data.activeThreats);
        
        // Update conversation history
        this.updateConversationHistory(data.conversationHistory);
        
        // Update recommended actions
        this.updateRecommendedActions(data.recommendedActions);
    }

    updateThreatLevel(level) {
        const threatLevelElement = document.getElementById('threat-level');
        if (!threatLevelElement) return;

        threatLevelElement.className = `threat-level ${level}`;
        threatLevelElement.textContent = level.toUpperCase();

        // Update color based on threat level
        const colors = {
            low: '#10b981',    // Green
            medium: '#f59e0b', // Yellow
            high: '#ef4444',   // Red
            critical: '#7f1d1d' // Dark Red
        };

        threatLevelElement.style.backgroundColor = colors[level] || colors.low;
    }

    updateActiveThreats(threats) {
        const threatsContainer = document.getElementById('active-threats');
        if (!threatsContainer) return;

        threatsContainer.innerHTML = threats.map(threat => `
            <div class="threat-item ${threat.severity}">
                <div class="threat-header">
                    <span class="threat-title">${threat.title}</span>
                    <span class="threat-severity">${threat.severity}</span>
                </div>
                <p class="threat-description">${threat.description}</p>
                <div class="threat-details">
                    <span class="threat-source">Source: ${threat.source}</span>
                    <span class="threat-time">Detected: ${this.formatTime(threat.timestamp)}</span>
                </div>
            </div>
        `).join('');
    }

    updateConversationHistory(messages) {
        const chatContainer = document.getElementById('chat-messages');
        if (!chatContainer) return;

        chatContainer.innerHTML = messages.map(message => `
            <div class="message ${message.type}">
                <div class="message-header">
                    <span class="message-sender">${message.sender}</span>
                    <span class="message-time">${this.formatTime(message.timestamp)}</span>
                </div>
                <div class="message-content">${message.content}</div>
            </div>
        `).join('');

        // Scroll to bottom
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    updateRecommendedActions(actions) {
        const actionsContainer = document.getElementById('recommended-actions');
        if (!actionsContainer) return;

        actionsContainer.innerHTML = actions.map(action => `
            <div class="action-item">
                <div class="action-header">
                    <span class="action-title">${action.title}</span>
                    <span class="action-priority">${action.priority}</span>
                </div>
                <p class="action-description">${action.description}</p>
                <button onclick="executeAction('${action.id}')" class="action-button">
                    Execute Action
                </button>
            </div>
        `).join('');
    }

    handleMessageSubmit(message) {
        if (!message.trim()) return;

        // Add user message to chat
        dataService.addChatMessage({
            type: 'user',
            sender: 'You',
            content: message,
            timestamp: new Date().toISOString()
        });

        // Send message to backend
        fetch('/api/chat/message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        })
        .then(response => response.json())
        .then(data => {
            // Add AI response to chat
            dataService.addChatMessage({
                type: 'ai',
                sender: 'CyberSentinel AI',
                content: data.response,
                timestamp: new Date().toISOString()
            });
        })
        .catch(error => {
            console.error('Failed to send message:', error);
            // Add error message to chat
            dataService.addChatMessage({
                type: 'error',
                sender: 'System',
                content: 'Failed to send message. Please try again.',
                timestamp: new Date().toISOString()
            });
        });
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleTimeString();
    }
}

// Initialize chat interface when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatInterface();
}); 