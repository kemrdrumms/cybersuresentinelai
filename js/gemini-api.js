/**
 * CyberSentinel AI - Gemini API Backend Connection
 * This file handles the integration with Google's Gemini API for cybersecurity analysis
 */

// Configuration for Gemini API
const GEMINI_CONFIG = {
    apiEndpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    apiKey: 'YOUR_GEMINI_API_KEY', // This would be stored securely in production
    model: 'gemini-pro',
    maxOutputTokens: 1024,
    temperature: 0.4,
    topK: 32,
    topP: 0.95
};

/**
 * Initialize Gemini API connection
 * This function would be called when the application loads
 */
function initGeminiAPI() {
    console.log('Initializing Gemini API connection...');
    
    // Check if API key is configured
    if (GEMINI_CONFIG.apiKey === 'YOUR_GEMINI_API_KEY') {
        console.warn('Gemini API key not configured. Using mock responses for demonstration.');
    }
    
    // Add event listeners for cybersecurity analysis forms
    setupAnalysisEventListeners();
}

/**
 * Setup event listeners for the various cybersecurity analysis forms
 */
function setupAnalysisEventListeners() {
    // Threat Detection form
    const threatForm = document.getElementById('threat-detection-form');
    if (threatForm) {
        threatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('threat-input').value;
            const resultContainer = document.getElementById('threat-results');
            performCybersecurityAnalysis('threat_detection', input, resultContainer);
        });
    }
    
    // Vulnerability Assessment form
    const vulnForm = document.getElementById('vulnerability-assessment-form');
    if (vulnForm) {
        vulnForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('vulnerability-input').value;
            const resultContainer = document.getElementById('vulnerability-results');
            performCybersecurityAnalysis('vulnerability_assessment', input, resultContainer);
        });
    }
    
    // Compliance Analysis form
    const complianceForm = document.getElementById('compliance-analysis-form');
    if (complianceForm) {
        complianceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('compliance-input').value;
            const framework = document.getElementById('compliance-framework').value;
            const resultContainer = document.getElementById('compliance-results');
            performCybersecurityAnalysis('compliance_analysis', input, resultContainer, { framework });
        });
    }
    
    // Security Chatbot
    const chatForm = document.getElementById('security-chat-form');
    if (chatForm) {
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('chat-input').value;
            const chatContainer = document.getElementById('chat-messages');
            handleSecurityChatMessage(input, chatContainer);
        });
    }
}

/**
 * Perform cybersecurity analysis using Gemini API
 * @param {string} analysisType - Type of analysis to perform
 * @param {string} input - User input to analyze
 * @param {HTMLElement} resultContainer - Container to display results
 * @param {Object} options - Additional options for the analysis
 */
async function performCybersecurityAnalysis(analysisType, input, resultContainer, options = {}) {
    // Show loading state
    resultContainer.innerHTML = `
        <div class="loading-container">
            <div class="loading-spinner"></div>
            <p>Analyzing with Gemini AI...</p>
        </div>
    `;
    
    try {
        // In a real implementation, this would call the actual Gemini API
        // For this demo, we'll use mock responses
        const response = await mockGeminiAPICall(analysisType, input, options);
        
        // Display the results
        displayAnalysisResults(analysisType, response, resultContainer);
    } catch (error) {
        resultContainer.innerHTML = `
            <div class="error-container">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Analysis Error</h3>
                <p>${error.message || 'An error occurred during analysis. Please try again.'}</p>
            </div>
        `;
    }
}

/**
 * Mock Gemini API call for demonstration purposes
 * In a real implementation, this would be replaced with actual API calls
 * @param {string} analysisType - Type of analysis to perform
 * @param {string} input - User input to analyze
 * @param {Object} options - Additional options for the analysis
 * @returns {Promise<Object>} - Mock API response
 */
function mockGeminiAPICall(analysisType, input, options = {}) {
    return new Promise((resolve) => {
        // Simulate API delay
        setTimeout(() => {
            let response;
            
            switch (analysisType) {
                case 'threat_detection':
                    response = generateMockThreatDetectionResponse(input);
                    break;
                case 'vulnerability_assessment':
                    response = generateMockVulnerabilityResponse(input);
                    break;
                case 'compliance_analysis':
                    response = generateMockComplianceResponse(input, options.framework);
                    break;
                case 'security_chat':
                    response = generateMockSecurityChatResponse(input);
                    break;
                default:
                    response = {
                        status: 'error',
                        message: 'Unknown analysis type'
                    };
            }
            
            resolve(response);
        }, 2000); // Simulate 2-second API delay
    });
}

/**
 * Generate mock threat detection response
 * @param {string} input - User input
 * @returns {Object} - Mock response
 */
function generateMockThreatDetectionResponse(input) {
    // Extract keywords from input to customize response
    const inputLower = input.toLowerCase();
    
    let threatLevel = 'medium';
    let threatType = 'Unknown';
    let recommendations = [];
    
    if (inputLower.includes('sql') || inputLower.includes('injection')) {
        threatLevel = 'high';
        threatType = 'SQL Injection';
        recommendations = [
            'Implement prepared statements or parameterized queries',
            'Use an ORM (Object-Relational Mapping) library',
            'Apply input validation and sanitization',
            'Implement a Web Application Firewall (WAF)'
        ];
    } else if (inputLower.includes('xss') || inputLower.includes('cross site')) {
        threatLevel = 'high';
        threatType = 'Cross-Site Scripting (XSS)';
        recommendations = [
            'Implement Content Security Policy (CSP)',
            'Use context-specific output encoding',
            'Sanitize user input',
            'Use modern frameworks that automatically escape output'
        ];
    } else if (inputLower.includes('ddos') || inputLower.includes('denial of service')) {
        threatLevel = 'critical';
        threatType = 'DDoS Attack';
        recommendations = [
            'Implement rate limiting',
            'Use a CDN with DDoS protection',
            'Configure firewall rules to filter malicious traffic',
            'Deploy an anti-DDoS solution'
        ];
    } else if (inputLower.includes('phish') || inputLower.includes('email')) {
        threatLevel = 'medium';
        threatType = 'Phishing Attack';
        recommendations = [
            'Implement email filtering and anti-phishing solutions',
            'Conduct regular security awareness training',
            'Use DMARC, SPF, and DKIM for email authentication',
            'Deploy multi-factor authentication'
        ];
    } else if (inputLower.includes('ransomware') || inputLower.includes('malware')) {
        threatLevel = 'critical';
        threatType = 'Ransomware/Malware';
        recommendations = [
            'Maintain regular, offline backups',
            'Keep systems and software updated',
            'Implement endpoint protection solutions',
            'Segment networks to limit lateral movement'
        ];
    }
    
    return {
        status: 'success',
        analysis: {
            threatLevel,
            threatType,
            detectionConfidence: Math.floor(Math.random() * 20 + 80) + '%', // Random 80-99%
            recommendations,
            summary: `Based on the analysis of "${input}", we've identified potential indicators of a ${threatType} attack with ${threatLevel} severity. This type of threat could compromise system integrity and data confidentiality if not addressed promptly.`,
            technicalDetails: `The analysis identified patterns consistent with known ${threatType} attack vectors. The threat intelligence database shows an increase in similar attacks targeting organizations in your industry over the past 30 days.`
        }
    };
}

/**
 * Generate mock vulnerability assessment response
 * @param {string} input - User input
 * @returns {Object} - Mock response
 */
function generateMockVulnerabilityResponse(input) {
    const inputLower = input.toLowerCase();
    
    // Generate random number of vulnerabilities (3-8)
    const numVulnerabilities = Math.floor(Math.random() * 6) + 3;
    
    // Create array of mock vulnerabilities
    const vulnerabilities = [];
    
    // Potential vulnerability types
    const vulnTypes = [
        { name: 'Outdated Software', severity: 'high', cve: 'CVE-2023-' + Math.floor(Math.random() * 10000) },
        { name: 'Weak Password Policy', severity: 'medium', cve: null },
        { name: 'Insecure API Endpoints', severity: 'high', cve: null },
        { name: 'Missing Security Headers', severity: 'low', cve: null },
        { name: 'Unpatched Operating System', severity: 'critical', cve: 'CVE-2023-' + Math.floor(Math.random() * 10000) },
        { name: 'Insecure File Permissions', severity: 'medium', cve: null },
        { name: 'Open Network Ports', severity: 'medium', cve: null },
        { name: 'Unencrypted Data Storage', severity: 'high', cve: null },
        { name: 'SQL Injection Vulnerability', severity: 'critical', cve: 'CVE-2023-' + Math.floor(Math.random() * 10000) },
        { name: 'Cross-Site Scripting (XSS)', severity: 'high', cve: 'CVE-2023-' + Math.floor(Math.random() * 10000) },
        { name: 'Insufficient Logging', severity: 'low', cve: null },
        { name: 'Default Credentials', severity: 'critical', cve: null }
    ];
    
    // Add specific vulnerabilities based on input
    if (inputLower.includes('web') || inputLower.includes('application')) {
        vulnerabilities.push({
            id: 'V-' + Math.floor(Math.random() * 10000),
            name: 'Cross-Site Scripting (XSS)',
            severity: 'high',
            cve: 'CVE-2023-' + Math.floor(Math.random() * 10000),
            description: 'The web application does not properly sanitize user input, allowing attackers to inject malicious scripts.',
            remediation: 'Implement proper input validation and output encoding. Consider using a Content Security Policy (CSP).'
        });
    }
    
    if (inputLower.includes('server') || inputLower.includes('linux') || inputLower.includes('windows')) {
        vulnerabilities.push({
            id: 'V-' + Math.floor(Math.random() * 10000),
            name: 'Outdated Operating System',
            severity: 'critical',
            cve: 'CVE-2023-' + Math.floor(Math.random() * 10000),
            description: 'The server is running an outdated operating system with known security vulnerabilities.',
            remediation: 'Update the operating system to the latest version and apply all security patches.'
        });
    }
    
    if (inputLower.includes('database') || inputLower.includes('sql')) {
        vulnerabilities.push({
            id: 'V-' + Math.floor(Math.random() * 10000),
            name: 'SQL Injection Vulnerability',
            severity: 'critical',
            cve: 'CVE-2023-' + Math.floor(Math.random() * 10000),
            description: 'The application does not properly validate user input before using it in SQL queries.',
            remediation: 'Use prepared statements or parameterized queries. Implement input validation and sanitization.'
        });
    }
    
    // Fill remaining vulnerabilities randomly
    while (vulnerabilities.length < numVulnerabilities) {
        const randomVuln = vulnTypes[Math.floor(Math.random() * vulnTypes.length)];
        
        vulnerabilities.push({
            id: 'V-' + Math.floor(Math.random() * 10000),
            name: randomVuln.name,
            severity: randomVuln.severity,
            cve: randomVuln.cve,
            description: `A ${randomVuln.severity} severity vulnerability was detected related to ${randomVuln.name.toLowerCase()}.`,
            remediation: `Implement security best practices for addressing ${randomVuln.name.toLowerCase()} vulnerabilities.`
        });
    }
    
    // Count vulnerabilities by severity
    const severityCounts = {
        critical: vulnerabilities.filter(v => v.severity === 'critical').length,
        high: vulnerabilities.filter(v => v.severity === 'high').length,
        medium: vulnerabilities.filter(v => v.severity === 'medium').length,
        low: vulnerabilities.filter(v => v.severity === 'low').length
    };
    
    return {
        status: 'success',
        analysis: {
            scanDate: new Date().toISOString(),
            targetSystem: input,
            vulnerabilitiesFound: vulnerabilities.length,
            severitySummary: severityCounts,
            vulnerabilities: vulnerabilities,
            overallRiskLevel: calculateRiskLevel(severityCounts),
            summary: `The vulnerability scan of "${input}" identified ${vulnerabilities.length} security issues. ${severityCounts.critical > 0 ? `${severityCounts.critical} critical vulnerabilities require immediate attention.` : ''} ${severityCounts.high > 0 ? `${severityCounts.high} high-severity vulnerabilities should be addressed as soon as possible.` : ''}`,
            recommendations: [
                'Address critical and high-severity vulnerabilities immediately',
                'Implement a regular patching schedule',
                'Conduct regular security assessments',
                'Implement defense-in-depth security controls'
            ]
        }
    };
}

/**
 * Calculate overall risk level based on vulnerability severity counts
 * @param {Object} severityCounts - Counts of vulnerabilities by severity
 * @returns {string} - Overall risk level
 */
function calculateRiskLevel(severityCounts) {
    if (severityCounts.critical > 0) {
        return 'Critical';
    } else if (severityCounts.high > 1) {
        return 'High';
    } else if (severityCounts.high > 0 || severityCounts.medium > 2) {
        return 'Medium';
    } else {
        return 'Low';
    }
}

/**
 * Generate mock compliance analysis response
 * @param {string} input - User input
 * @param {string} framework - Compliance framework
 * @returns {Object} - Mock response
 */
function generateMockComplianceResponse(input, framework) {
    // Default to NIST if framework not specified
    const complianceFramework = framework || 'NIST CSF';
    
    // Generate random compliance score (60-95%)
    const complianceScore = Math.floor(Math.random() * 36) + 60;
    
    // Framework-specific controls and gaps
    let controls = [];
    let gaps = [];
    
    switch (complianceFramework) {
        case 'NIST CSF':
            controls = [
                { id: 'ID.AM-1', name: 'Asset Inventory', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'ID.AM-2', name: 'Software Inventory', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'PR.AC-1', name: 'Identity Management', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'PR.AC-4', name: 'Access Control', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'PR.DS-1', name: 'Data Protection', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'PR.IP-3', name: 'Configuration Management', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'DE.CM-1', name: 'Network Monitoring', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'DE.CM-4', name: 'Malware Detection', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'RS.RP-1', name: 'Incident Response Plan', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'RC.RP-1', name: 'Recovery Planning', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' }
            ];
            
            gaps = controls.filter(c => c.status === 'non-compliant').map(c => {
                return {
                    control: c.id,
                    name: c.name,
                    description: `The ${c.name.toLowerCase()} control is not properly implemented or documented.`,
                    recommendation: `Implement and document ${c.name.toLowerCase()} processes according to NIST CSF guidelines.`
                };
            });
            break;
            
        case 'GDPR':
            controls = [
                { id: 'Art. 5', name: 'Data Processing Principles', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 6', name: 'Lawfulness of Processing', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 7', name: 'Consent', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 15', name: 'Right of Access', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 17', name: 'Right to Erasure', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 25', name: 'Data Protection by Design', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 30', name: 'Records of Processing', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 32', name: 'Security of Processing', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 33', name: 'Breach Notification', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'Art. 35', name: 'Data Protection Impact Assessment', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' }
            ];
            
            gaps = controls.filter(c => c.status === 'non-compliant').map(c => {
                return {
                    control: c.id,
                    name: c.name,
                    description: `The organization does not fully comply with GDPR ${c.name.toLowerCase()} requirements.`,
                    recommendation: `Review and update ${c.name.toLowerCase()} processes to ensure GDPR compliance.`
                };
            });
            break;
            
        case 'SOC 2':
            controls = [
                { id: 'CC1.1', name: 'Control Environment', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'CC2.1', name: 'Communication and Information', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'CC3.1', name: 'Risk Assessment', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'CC4.1', name: 'Monitoring Activities', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'CC5.1', name: 'Control Activities', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'CC6.1', name: 'Logical Access', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'CC7.1', name: 'System Operations', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'CC8.1', name: 'Change Management', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'CC9.1', name: 'Risk Mitigation', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'A1.1', name: 'Availability', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' }
            ];
            
            gaps = controls.filter(c => c.status === 'non-compliant').map(c => {
                return {
                    control: c.id,
                    name: c.name,
                    description: `The ${c.name.toLowerCase()} control does not meet SOC 2 requirements.`,
                    recommendation: `Enhance ${c.name.toLowerCase()} controls to align with SOC 2 Trust Services Criteria.`
                };
            });
            break;
            
        default:
            // Generic compliance controls
            controls = [
                { id: 'C-1', name: 'Security Policies', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'C-2', name: 'Access Control', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'C-3', name: 'Data Protection', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'C-4', name: 'Incident Response', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' },
                { id: 'C-5', name: 'Business Continuity', status: Math.random() > 0.3 ? 'compliant' : 'non-compliant' }
            ];
            
            gaps = controls.filter(c => c.status === 'non-compliant').map(c => {
                return {
                    control: c.id,
                    name: c.name,
                    description: `The ${c.name.toLowerCase()} control is not properly implemented.`,
                    recommendation: `Implement ${c.name.toLowerCase()} controls according to industry best practices.`
                };
            });
    }
    
    // Calculate compliance metrics
    const compliantControls = controls.filter(c => c.status === 'compliant').length;
    const totalControls = controls.length;
    
    return {
        status: 'success',
        analysis: {
            framework: complianceFramework,
            scanDate: new Date().toISOString(),
            complianceScore: complianceScore + '%',
            compliantControls: compliantControls,
            totalControls: totalControls,
            controls: controls,
            gaps: gaps,
            summary: `The compliance analysis for "${input}" against ${complianceFramework} shows an overall compliance score of ${complianceScore}%. ${compliantControls} out of ${totalControls} controls are compliant. ${gaps.length} compliance gaps were identified that require remediation.`,
            recommendations: [
                'Address identified compliance gaps',
                'Implement regular compliance monitoring',
                'Document compliance controls and procedures',
                'Conduct regular compliance training for staff'
            ]
        }
    };
}

/**
 * Generate mock security chat response
 * @param {string} input - User message
 * @returns {Object} - Mock response
 */
function generateMockSecurityChatResponse(input) {
    const inputLower = input.toLowerCase();
    let response = '';
    
    // Generate contextual responses based on input
    if (inputLower.includes('password') || inputLower.includes('passwords')) {
        response = "Strong passwords are essential for cybersecurity. I recommend using passwords that are at least 12 characters long, with a mix of uppercase and lowercase letters, numbers, and special characters. Even better, consider using a password manager to generate and store unique passwords for each account. Additionally, enable multi-factor authentication (MFA) wherever possible for an extra layer of security.";
    } else if (inputLower.includes('phishing') || inputLower.includes('email') || inputLower.includes('emails')) {
        response = "Phishing remains one of the most common attack vectors. To protect against phishing attacks, be suspicious of unexpected emails, check sender addresses carefully, hover over links before clicking, and never provide sensitive information in response to an email request. Implement email filtering solutions and conduct regular security awareness training for your team.";
    } else if (inputLower.includes('ransomware') || inputLower.includes('malware')) {
        response = "Ransomware is a significant threat to organizations of all sizes. To protect against ransomware, maintain regular, offline backups of critical data, keep all systems and software updated with the latest security patches, use endpoint protection solutions, implement network segmentation, and develop an incident response plan specifically for ransomware attacks.";
    } else if (inputLower.includes('firewall') || inputLower.includes('network')) {
        response = "Network security is fundamental to your overall security posture. Ensure your firewalls are properly configured with default-deny policies, implement network segmentation to limit lateral movement, use intrusion detection/prevention systems, regularly audit network traffic, and consider implementing a zero-trust network architecture for sensitive systems.";
    } else if (inputLower.includes('compliance') || inputLower.includes('regulation')) {
        response = "Cybersecurity compliance requirements vary by industry and region. Common frameworks include NIST CSF, ISO 27001, GDPR, HIPAA, and SOC 2. To improve compliance, map your security controls to relevant frameworks, conduct regular gap assessments, maintain documentation of security policies and procedures, and consider working with compliance specialists for your specific requirements.";
    } else if (inputLower.includes('incident') || inputLower.includes('breach')) {
        response = "Effective incident response is critical for minimizing damage from security breaches. Develop a formal incident response plan that includes detection, analysis, containment, eradication, recovery, and lessons learned phases. Establish clear roles and responsibilities, conduct regular tabletop exercises, and ensure proper documentation throughout the incident response process.";
    } else if (inputLower.includes('cloud') || inputLower.includes('aws') || inputLower.includes('azure')) {
        response = "Cloud security requires a shared responsibility approach. While cloud providers secure the infrastructure, you're responsible for securing your data and applications. Implement strong identity and access management, encrypt sensitive data, use security groups and network ACLs, enable logging and monitoring, regularly review permissions, and consider using cloud security posture management (CSPM) tools.";
    } else {
        response = "I'm your AI cybersecurity assistant. I can provide guidance on various security topics including threat detection, vulnerability management, compliance, incident response, and security best practices. How can I assist with your specific cybersecurity needs today?";
    }
    
    return {
        status: 'success',
        message: response
    };
}

/**
 * Display analysis results in the UI
 * @param {string} analysisType - Type of analysis performed
 * @param {Object} response - Analysis response
 * @param {HTMLElement} container - Container to display results
 */
function displayAnalysisResults(analysisType, response, container) {
    if (response.status !== 'success') {
        container.innerHTML = `
            <div class="error-container">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Analysis Error</h3>
                <p>${response.message || 'An error occurred during analysis.'}</p>
            </div>
        `;
        return;
    }
    
    switch (analysisType) {
        case 'threat_detection':
            displayThreatResults(response.analysis, container);
            break;
        case 'vulnerability_assessment':
            displayVulnerabilityResults(response.analysis, container);
            break;
        case 'compliance_analysis':
            displayComplianceResults(response.analysis, container);
            break;
        default:
            container.innerHTML = `
                <div class="analysis-container">
                    <h3>Analysis Results</h3>
                    <p>${JSON.stringify(response.analysis)}</p>
                </div>
            `;
    }
}

/**
 * Display threat detection results
 * @param {Object} analysis - Threat analysis data
 * @param {HTMLElement} container - Container to display results
 */
function displayThreatResults(analysis, container) {
    // Define color based on threat level
    let threatColor = '#3498DB'; // Default blue
    
    switch (analysis.threatLevel) {
        case 'low':
            threatColor = '#2ECC71'; // Green
            break;
        case 'medium':
            threatColor = '#F39C12'; // Orange
            break;
        case 'high':
            threatColor = '#E67E22'; // Dark orange
            break;
        case 'critical':
            threatColor = '#E74C3C'; // Red
            break;
    }
    
    // Create recommendations HTML
    const recommendationsHtml = analysis.recommendations.map(rec => 
        `<li>${rec}</li>`
    ).join('');
    
    // Build the results HTML
    container.innerHTML = `
        <div class="analysis-container">
            <div class="analysis-header">
                <div class="threat-level" style="background-color: ${threatColor}">
                    <span>${analysis.threatLevel.toUpperCase()}</span>
                </div>
                <div class="threat-info">
                    <h3>${analysis.threatType}</h3>
                    <p>Confidence: ${analysis.detectionConfidence}</p>
                </div>
            </div>
            
            <div class="analysis-section">
                <h4>Summary</h4>
                <p>${analysis.summary}</p>
            </div>
            
            <div class="analysis-section">
                <h4>Technical Details</h4>
                <p>${analysis.technicalDetails}</p>
            </div>
            
            <div class="analysis-section">
                <h4>Recommendations</h4>
                <ul class="recommendations-list">
                    ${recommendationsHtml}
                </ul>
            </div>
            
            <div class="analysis-footer">
                <button class="btn btn-primary download-report">Download Report</button>
                <button class="btn btn-secondary share-report">Share Report</button>
            </div>
        </div>
    `;
    
    // Add event listeners for buttons
    const downloadBtn = container.querySelector('.download-report');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            alert('In a real implementation, this would download a PDF report of the threat analysis.');
        });
    }
}

/**
 * Display vulnerability assessment results
 * @param {Object} analysis - Vulnerability analysis data
 * @param {HTMLElement} container - Container to display results
 */
function displayVulnerabilityResults(analysis, container) {
    // Create vulnerability items HTML
    const vulnerabilitiesHtml = analysis.vulnerabilities.map(vuln => {
        // Define color based on severity
        let severityColor = '#3498DB'; // Default blue
        
        switch (vuln.severity) {
            case 'low':
                severityColor = '#2ECC71'; // Green
                break;
            case 'medium':
                severityColor = '#F39C12'; // Orange
                break;
            case 'high':
                severityColor = '#E67E22'; // Dark orange
                break;
            case 'critical':
                severityColor = '#E74C3C'; // Red
                break;
        }
        
        return `
            <div class="vulnerability-item">
                <div class="vulnerability-header">
                    <div class="vulnerability-severity" style="background-color: ${severityColor}">
                        ${vuln.severity.toUpperCase()}
                    </div>
                    <div class="vulnerability-info">
                        <h4>${vuln.name}</h4>
                        <p>ID: ${vuln.id} ${vuln.cve ? `| CVE: ${vuln.cve}` : ''}</p>
                    </div>
                </div>
                <div class="vulnerability-details">
                    <p><strong>Description:</strong> ${vuln.description}</p>
                    <p><strong>Remediation:</strong> ${vuln.remediation}</p>
                </div>
            </div>
        `;
    }).join('');
    
    // Create recommendations HTML
    const recommendationsHtml = analysis.recommendations.map(rec => 
        `<li>${rec}</li>`
    ).join('');
    
    // Build the results HTML
    container.innerHTML = `
        <div class="analysis-container">
            <div class="analysis-header">
                <div class="risk-level" style="background-color: ${getRiskLevelColor(analysis.overallRiskLevel)}">
                    <span>${analysis.overallRiskLevel.toUpperCase()}</span>
                </div>
                <div class="scan-info">
                    <h3>Vulnerability Assessment</h3>
                    <p>Scan Date: ${new Date(analysis.scanDate).toLocaleString()}</p>
                </div>
            </div>
            
            <div class="analysis-section">
                <h4>Summary</h4>
                <p>${analysis.summary}</p>
                
                <div class="severity-summary">
                    <div class="severity-item" style="background-color: #E74C3C">
                        <span class="severity-count">${analysis.severitySummary.critical}</span>
                        <span class="severity-label">Critical</span>
                    </div>
                    <div class="severity-item" style="background-color: #E67E22">
                        <span class="severity-count">${analysis.severitySummary.high}</span>
                        <span class="severity-label">High</span>
                    </div>
                    <div class="severity-item" style="background-color: #F39C12">
                        <span class="severity-count">${analysis.severitySummary.medium}</span>
                        <span class="severity-label">Medium</span>
                    </div>
                    <div class="severity-item" style="background-color: #2ECC71">
                        <span class="severity-count">${analysis.severitySummary.low}</span>
                        <span class="severity-label">Low</span>
                    </div>
                </div>
            </div>
            
            <div class="analysis-section">
                <h4>Vulnerabilities (${analysis.vulnerabilitiesFound})</h4>
                <div class="vulnerabilities-list">
                    ${vulnerabilitiesHtml}
                </div>
            </div>
            
            <div class="analysis-section">
                <h4>Recommendations</h4>
                <ul class="recommendations-list">
                    ${recommendationsHtml}
                </ul>
            </div>
            
            <div class="analysis-footer">
                <button class="btn btn-primary download-report">Download Report</button>
                <button class="btn btn-secondary share-report">Share Report</button>
            </div>
        </div>
    `;
    
    // Add event listeners for buttons
    const downloadBtn = container.querySelector('.download-report');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            alert('In a real implementation, this would download a PDF report of the vulnerability assessment.');
        });
    }
}

/**
 * Get color for risk level
 * @param {string} riskLevel - Risk level
 * @returns {string} - Color code
 */
function getRiskLevelColor(riskLevel) {
    switch (riskLevel.toLowerCase()) {
        case 'critical':
            return '#E74C3C'; // Red
        case 'high':
            return '#E67E22'; // Dark orange
        case 'medium':
            return '#F39C12'; // Orange
        case 'low':
            return '#2ECC71'; // Green
        default:
            return '#3498DB'; // Blue
    }
}

/**
 * Display compliance analysis results
 * @param {Object} analysis - Compliance analysis data
 * @param {HTMLElement} container - Container to display results
 */
function displayComplianceResults(analysis, container) {
    // Create gaps HTML
    const gapsHtml = analysis.gaps.map(gap => {
        return `
            <div class="gap-item">
                <div class="gap-header">
                    <h4>${gap.control}: ${gap.name}</h4>
                </div>
                <div class="gap-details">
                    <p><strong>Description:</strong> ${gap.description}</p>
                    <p><strong>Recommendation:</strong> ${gap.recommendation}</p>
                </div>
            </div>
        `;
    }).join('');
    
    // Create recommendations HTML
    const recommendationsHtml = analysis.recommendations.map(rec => 
        `<li>${rec}</li>`
    ).join('');
    
    // Calculate compliance percentage for visual representation
    const compliancePercentage = parseInt(analysis.complianceScore);
    
    // Build the results HTML
    container.innerHTML = `
        <div class="analysis-container">
            <div class="analysis-header">
                <div class="compliance-score">
                    <div class="score-circle" style="background: conic-gradient(#3498DB ${compliancePercentage}%, #f3f3f3 0);">
                        <span>${analysis.complianceScore}</span>
                    </div>
                </div>
                <div class="compliance-info">
                    <h3>${analysis.framework} Compliance</h3>
                    <p>Scan Date: ${new Date(analysis.scanDate).toLocaleString()}</p>
                    <p>${analysis.compliantControls} of ${analysis.totalControls} controls compliant</p>
                </div>
            </div>
            
            <div class="analysis-section">
                <h4>Summary</h4>
                <p>${analysis.summary}</p>
            </div>
            
            <div class="analysis-section">
                <h4>Compliance Gaps (${analysis.gaps.length})</h4>
                <div class="gaps-list">
                    ${gapsHtml}
                </div>
            </div>
            
            <div class="analysis-section">
                <h4>Recommendations</h4>
                <ul class="recommendations-list">
                    ${recommendationsHtml}
                </ul>
            </div>
            
            <div class="analysis-footer">
                <button class="btn btn-primary download-report">Download Report</button>
                <button class="btn btn-secondary share-report">Share Report</button>
            </div>
        </div>
    `;
    
    // Add event listeners for buttons
    const downloadBtn = container.querySelector('.download-report');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            alert('In a real implementation, this would download a PDF report of the compliance analysis.');
        });
    }
}

/**
 * Handle security chatbot messages
 * @param {string} message - User message
 * @param {HTMLElement} chatContainer - Chat messages container
 */
async function handleSecurityChatMessage(message, chatContainer) {
    // Don't process empty messages
    if (!message.trim()) return;
    
    // Add user message to chat
    addChatMessage(message, 'user', chatContainer);
    
    // Clear input field
    document.getElementById('chat-input').value = '';
    
    // Add typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-message bot typing';
    typingIndicator.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    chatContainer.appendChild(typingIndicator);
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    try {
        // Get response from Gemini API (mock for demo)
        const response = await mockGeminiAPICall('security_chat', message);
        
        // Remove typing indicator
        chatContainer.removeChild(typingIndicator);
        
        // Add bot response to chat
        addChatMessage(response.message, 'bot', chatContainer);
    } catch (error) {
        // Remove typing indicator
        chatContainer.removeChild(typingIndicator);
        
        // Add error message
        addChatMessage('Sorry, I encountered an error processing your request. Please try again.', 'bot error', chatContainer);
    }
}

/**
 * Add message to chat
 * @param {string} message - Message text
 * @param {string} sender - 'user' or 'bot'
 * @param {HTMLElement} container - Chat container
 */
function addChatMessage(message, sender, container) {
    const messageElement = document.createElement('div');
    messageElement.className = `chat-message ${sender}`;
    
    if (sender === 'user') {
        messageElement.innerHTML = `
            <div class="message-content">
                <p>${message}</p>
            </div>
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
        `;
    } else {
        messageElement.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${message}</p>
            </div>
        `;
    }
    
    container.appendChild(messageElement);
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
}

// Initialize Gemini API when the script loads
document.addEventListener('DOMContentLoaded', initGeminiAPI);

// Export functions for use in other scripts
window.CyberSentinelAPI = {
    performCybersecurityAnalysis,
    handleSecurityChatMessage
};
