class ChatManager {
    constructor() {
        this.currentBot = 'security';
        this.chats = [];
        this.maxChats = 3;
        this.currentChatId = null;
        this.initializeUI();
        this.loadChats();
    }

    initializeUI() {
        this.bindUIElements();
        this.attachEventListeners();
    }

    bindUIElements() {
        this.botSelector = document.querySelector('.bot-selector');
        this.chatHistory = document.querySelector('.chat-history');
        this.messageInput = document.querySelector('.message-input');
        this.sendButton = document.querySelector('.send-button');
        this.downloadButton = document.querySelector('#downloadChat');
    }

    attachEventListeners() {
        this.botSelector.addEventListener('change', () => this.switchBot());
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.downloadButton.addEventListener('click', () => this.downloadCurrentChat());
    }

    async sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message) return;

        // Add user message
        this.addMessageToUI(message, 'user');
        this.messageInput.value = '';

        // Generate structured AI response
        const response = await this.generateStructuredResponse(message);
        this.addMessageToUI(response, 'ai');

        // Update chat storage
        this.updateChatStorage();
    }

    async generateStructuredResponse(userMessage) {
        // Simulate RAG with structured response
        const context = this.getRelevantContext(userMessage);
        
        // Structure response like a mini thesis
        const response = {
            summary: '', // Brief abstract
            context: '', // Introduction/background
            analysis: '', // Methodology & results
            conclusion: '', // Conclusion & recommendations
            references: [] // Key sources if applicable
        };

        // Intelligent prompting logic here
        // This would be replaced with actual API calls to your LLM

        return this.formatResponse(response);
    }

    getRelevantContext(message) {
        // Implement context retrieval logic
        // This would integrate with your actual RAG system
        return [];
    }

    formatResponse(response) {
        // Convert structured response to concise, readable format
        return `${response.summary}\n\n${response.analysis}\n\n${response.conclusion}`;
    }

    switchBot() {
        this.currentBot = this.botSelector.value;
        // Update UI and context for new bot
    }

    createNewChat() {
        if (this.chats.length >= this.maxChats) {
            alert('Maximum chat limit reached. Please download and delete an old chat to continue.');
            return false;
        }

        const chatId = Date.now().toString();
        const newChat = {
            id: chatId,
            bot: this.currentBot,
            messages: [],
            created: new Date()
        };

        this.chats.push(newChat);
        this.currentChatId = chatId;
        this.updateChatStorage();
        this.renderChatHistory();
        return true;
    }

    downloadCurrentChat() {
        const chat = this.chats.find(c => c.id === this.currentChatId);
        if (!chat) return;

        const content = JSON.stringify(chat, null, 2);
        const blob = new Blob([content], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat_${chat.bot}_${new Date().toISOString()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    updateChatStorage() {
        localStorage.setItem('chats', JSON.stringify(this.chats));
    }

    loadChats() {
        const savedChats = localStorage.getItem('chats');
        if (savedChats) {
            this.chats = JSON.parse(savedChats);
            this.renderChatHistory();
        }
    }

    renderChatHistory() {
        this.chatHistory.innerHTML = '';
        this.chats.forEach(chat => {
            const element = this.createChatHistoryElement(chat);
            this.chatHistory.appendChild(element);
        });
    }

    createChatHistoryElement(chat) {
        const div = document.createElement('div');
        div.className = `chat-session ${chat.id === this.currentChatId ? 'active' : ''}`;
        div.textContent = `${chat.bot} - ${new Date(chat.created).toLocaleDateString()}`;
        div.onclick = () => this.loadChat(chat.id);
        return div;
    }
}

// Initialize chat manager when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.chatManager = new ChatManager();
}); 