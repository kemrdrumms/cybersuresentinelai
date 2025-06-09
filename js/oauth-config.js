// OAuth Configuration
const oauthConfig = {
    google: {
        clientId: 'YOUR_GOOGLE_CLIENT_ID',
        redirectUri: `${window.location.origin}/auth/google/callback`,
        scope: 'email profile',
        responseType: 'code'
    },
    github: {
        clientId: 'YOUR_GITHUB_CLIENT_ID',
        redirectUri: `${window.location.origin}/auth/github/callback`,
        scope: 'user:email',
        responseType: 'code'
    },
    microsoft: {
        clientId: 'YOUR_MICROSOFT_CLIENT_ID',
        redirectUri: `${window.location.origin}/auth/microsoft/callback`,
        scope: 'user.read',
        responseType: 'code'
    }
};

// OAuth Provider URLs
const oauthUrls = {
    google: 'https://accounts.google.com/o/oauth2/v2/auth',
    github: 'https://github.com/login/oauth/authorize',
    microsoft: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize'
};

// OAuth Token Endpoints
const tokenEndpoints = {
    google: 'https://oauth2.googleapis.com/token',
    github: 'https://github.com/login/oauth/access_token',
    microsoft: 'https://login.microsoftonline.com/common/oauth2/v2.0/token'
};

// User Info Endpoints
const userInfoEndpoints = {
    google: 'https://www.googleapis.com/oauth2/v2/userinfo',
    github: 'https://api.github.com/user',
    microsoft: 'https://graph.microsoft.com/v1.0/me'
};

export { oauthConfig, oauthUrls, tokenEndpoints, userInfoEndpoints }; 