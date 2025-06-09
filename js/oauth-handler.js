import { oauthConfig, oauthUrls, tokenEndpoints, userInfoEndpoints } from './oauth-config.js';

class OAuthHandler {
    constructor() {
        this.providers = ['google', 'github', 'microsoft'];
    }

    // Initialize OAuth buttons
    initOAuthButtons() {
        this.providers.forEach(provider => {
            const button = document.getElementById(`${provider}-oauth-btn`);
            if (button) {
                button.addEventListener('click', () => this.startOAuthFlow(provider));
            }
        });
    }

    // Start OAuth flow
    async startOAuthFlow(provider) {
        const config = oauthConfig[provider];
        const url = new URL(oauthUrls[provider]);
        
        // Add OAuth parameters
        url.searchParams.append('client_id', config.clientId);
        url.searchParams.append('redirect_uri', config.redirectUri);
        url.searchParams.append('response_type', config.responseType);
        url.searchParams.append('scope', config.scope);
        
        // Add state parameter for security
        const state = this.generateState();
        url.searchParams.append('state', state);
        localStorage.setItem('oauth_state', state);
        
        // Redirect to OAuth provider
        window.location.href = url.toString();
    }

    // Handle OAuth callback
    async handleCallback(provider) {
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');
        const state = urlParams.get('state');
        
        // Verify state
        const savedState = localStorage.getItem('oauth_state');
        if (state !== savedState) {
            throw new Error('Invalid state parameter');
        }
        
        // Exchange code for token
        const token = await this.exchangeCodeForToken(provider, code);
        
        // Get user info
        const userInfo = await this.getUserInfo(provider, token);
        
        // Store user session
        this.storeUserSession(userInfo);
        
        // Redirect to dashboard
        window.location.href = '/dashboard.html';
    }

    // Exchange authorization code for access token
    async exchangeCodeForToken(provider, code) {
        const config = oauthConfig[provider];
        const response = await fetch(tokenEndpoints[provider], {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                client_id: config.clientId,
                code: code,
                redirect_uri: config.redirectUri,
                grant_type: 'authorization_code'
            })
        });

        if (!response.ok) {
            throw new Error('Failed to exchange code for token');
        }

        const data = await response.json();
        return data.access_token;
    }

    // Get user information from provider
    async getUserInfo(provider, token) {
        const response = await fetch(userInfoEndpoints[provider], {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to get user info');
        }

        return await response.json();
    }

    // Store user session
    storeUserSession(userInfo) {
        // Store user info in localStorage or sessionStorage
        localStorage.setItem('user', JSON.stringify(userInfo));
        localStorage.setItem('isAuthenticated', 'true');
    }

    // Generate random state parameter
    generateState() {
        return Math.random().toString(36).substring(2, 15);
    }

    // Check if user is authenticated
    isAuthenticated() {
        return localStorage.getItem('isAuthenticated') === 'true';
    }

    // Logout user
    logout() {
        localStorage.removeItem('user');
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('oauth_state');
        window.location.href = '/index.html';
    }
}

export default OAuthHandler; 