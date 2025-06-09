const express = require('express');
const cors = require('cors');
const WebSocket = require('ws');
const { OAuth2Client } = require('google-auth-library');
const { Octokit } = require('@octokit/rest');
const { Client } = require('@microsoft/microsoft-graph-client');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// OAuth Clients
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const githubClient = new Octokit({
    auth: process.env.GITHUB_CLIENT_SECRET
});
const microsoftClient = Client.init({
    authProvider: (done) => {
        done(null, process.env.MICROSOFT_CLIENT_SECRET);
    }
});

// WebSocket server
const wss = new WebSocket.Server({ noServer: true });

// Store connected clients
const clients = new Set();

// WebSocket connection handler
wss.on('connection', (ws) => {
    clients.add(ws);

    ws.on('message', (message) => {
        const data = JSON.parse(message);
        handleWebSocketMessage(ws, data);
    });

    ws.on('close', () => {
        clients.delete(ws);
    });
});

// Handle WebSocket messages
async function handleWebSocketMessage(ws, data) {
    switch (data.type) {
        case 'chat_message':
            const response = await generateAIResponse(data.message);
            ws.send(JSON.stringify({
                type: 'chat_response',
                content: response
            }));
            break;
        // Add other message type handlers as needed
    }
}

// AI Response Generation
async function generateAIResponse(message) {
    try {
        const response = await aiService.generateResponse(message);
        return response;
    } catch (error) {
        console.error('AI Response Generation Error:', error);
        return 'I apologize, but I encountered an error while processing your request. Please try again later.';
    }
}

// OAuth Routes
app.post('/auth/google', async (req, res) => {
    try {
        const { token } = req.body;
        const ticket = await googleClient.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID
        });
        const payload = ticket.getPayload();
        
        // Create or update user in your database
        const user = await createOrUpdateUser({
            email: payload.email,
            name: payload.name,
            picture: payload.picture,
            provider: 'google'
        });

        res.json({ user });
    } catch (error) {
        console.error('Google Auth Error:', error);
        res.status(500).json({ error: 'Authentication failed' });
    }
});

app.post('/auth/github', async (req, res) => {
    try {
        const { code } = req.body;
        const { data } = await githubClient.oauth.createAccessToken({
            code,
            client_id: process.env.GITHUB_CLIENT_ID,
            client_secret: process.env.GITHUB_CLIENT_SECRET
        });

        const user = await githubClient.users.getAuthenticated();
        
        // Create or update user in your database
        const dbUser = await createOrUpdateUser({
            email: user.data.email,
            name: user.data.name,
            picture: user.data.avatar_url,
            provider: 'github'
        });

        res.json({ user: dbUser });
    } catch (error) {
        console.error('GitHub Auth Error:', error);
        res.status(500).json({ error: 'Authentication failed' });
    }
});

app.post('/auth/microsoft', async (req, res) => {
    try {
        const { token } = req.body;
        const user = await microsoftClient.api('/me').get();
        
        // Create or update user in your database
        const dbUser = await createOrUpdateUser({
            email: user.mail,
            name: user.displayName,
            picture: null, // Microsoft doesn't provide profile picture in basic scope
            provider: 'microsoft'
        });

        res.json({ user: dbUser });
    } catch (error) {
        console.error('Microsoft Auth Error:', error);
        res.status(500).json({ error: 'Authentication failed' });
    }
});

// Chat API Routes
app.post('/api/chat/message', async (req, res) => {
    try {
        const { message } = req.body;
        const response = await generateAIResponse(message);
        res.json({ response });
    } catch (error) {
        console.error('Chat API Error:', error);
        res.status(500).json({ error: 'Failed to process message' });
    }
});

// Dashboard API Routes
app.post('/api/dashboard/refresh', async (req, res) => {
    try {
        // Fetch latest dashboard data
        const dashboardData = await fetchDashboardData();
        
        // Broadcast to all connected clients
        broadcastToClients({
            type: 'dashboard_update',
            payload: dashboardData
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Dashboard Refresh Error:', error);
        res.status(500).json({ error: 'Failed to refresh dashboard' });
    }
});

// Helper Functions
async function createOrUpdateUser(userData) {
    // Implement your user creation/update logic here
    // This is a placeholder implementation
    return {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        ...userData
    };
}

async function fetchDashboardData() {
    // Implement your dashboard data fetching logic here
    // This is a placeholder implementation
    return {
        totalThreats: Math.floor(Math.random() * 100),
        activeAlerts: Math.floor(Math.random() * 20),
        resolvedThreats: Math.floor(Math.random() * 80),
        systemHealth: {
            cpu: Math.floor(Math.random() * 100),
            memory: Math.floor(Math.random() * 100),
            storage: Math.floor(Math.random() * 100),
            network: Math.floor(Math.random() * 100)
        }
    };
}

function broadcastToClients(data) {
    clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(data));
        }
    });
}

// Start server
const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

// Upgrade HTTP server to WebSocket
server.on('upgrade', (request, socket, head) => {
    wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
    });
}); 