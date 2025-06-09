const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const xss = require('xss-clean');
const hpp = require('hpp');
const cors = require('cors');

// Rate limiting configuration
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});

// DDoS protection configuration
const ddosLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 30, // Limit each IP to 30 requests per minute
    message: 'Possible DDoS attack detected. Please try again later.'
});

// API rate limiting
const apiLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 60, // Limit each IP to 60 requests per minute
    message: 'Too many API requests, please try again later.'
});

// Security middleware configuration
const securityMiddleware = {
    // Basic security headers
    helmet: helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'", "'unsafe-inline'", 'https://js.stripe.com'],
                styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
                imgSrc: ["'self'", 'data:', 'https:'],
                connectSrc: ["'self'", 'https://api.stripe.com', 'wss://your-backend-url'],
                fontSrc: ["'self'", 'https://fonts.gstatic.com'],
                objectSrc: ["'none'"],
                mediaSrc: ["'self'"],
                frameSrc: ["'self'", 'https://js.stripe.com']
            }
        },
        crossOriginEmbedderPolicy: true,
        crossOriginOpenerPolicy: true,
        crossOriginResourcePolicy: { policy: "same-site" },
        dnsPrefetchControl: true,
        frameguard: { action: 'deny' },
        hidePoweredBy: true,
        hsts: true,
        ieNoOpen: true,
        noSniff: true,
        referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
        xssFilter: true
    }),

    // CORS configuration
    cors: cors({
        origin: process.env.FRONTEND_URL || 'http://localhost:3000',
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true,
        maxAge: 86400 // 24 hours
    }),

    // XSS protection
    xss: xss(),

    // HTTP Parameter Pollution protection
    hpp: hpp(),

    // Rate limiters
    limiter,
    ddosLimiter,
    apiLimiter,

    // Request size limiting
    requestSizeLimit: (req, res, next) => {
        if (req.headers['content-length'] > 1024 * 1024) { // 1MB limit
            return res.status(413).json({ error: 'Request entity too large' });
        }
        next();
    },

    // SQL injection protection
    sqlInjectionProtection: (req, res, next) => {
        const sqlPattern = /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|CREATE|TRUNCATE)\b)/i;
        const body = JSON.stringify(req.body);
        const query = JSON.stringify(req.query);
        
        if (sqlPattern.test(body) || sqlPattern.test(query)) {
            return res.status(403).json({ error: 'Invalid request' });
        }
        next();
    }
};

module.exports = securityMiddleware; 