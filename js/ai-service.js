// AI Service for handling AI model interactions
class AIService {
    constructor() {
        this.model = 'gemini-pro'; // Default to Gemini
        this.apiKey = process.env.GEMINI_API_KEY;
        this.awsConfig = {
            region: process.env.AWS_REGION,
            credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
            }
        };
    }

    // Set the AI model to use
    setModel(model) {
        this.model = model;
    }

    // Generate response using Gemini
    async generateGeminiResponse(prompt) {
        try {
            const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: this.formatPrompt(prompt)
                        }]
                    }]
                })
            });

            const data = await response.json();
            return data.candidates[0].content.parts[0].text;
        } catch (error) {
            console.error('Gemini API Error:', error);
            throw error;
        }
    }

    // Generate response using AWS Bedrock
    async generateAWSResponse(prompt) {
        try {
            const bedrock = new AWS.BedrockRuntime(this.awsConfig);
            const response = await bedrock.invokeModel({
                modelId: 'anthropic.claude-v2',
                body: JSON.stringify({
                    prompt: this.formatPrompt(prompt),
                    max_tokens: 1000,
                    temperature: 0.7
                })
            }).promise();

            return JSON.parse(response.body.toString()).completion;
        } catch (error) {
            console.error('AWS Bedrock Error:', error);
            throw error;
        }
    }

    // Format prompt with system context
    formatPrompt(userPrompt) {
        return `You are CyberSentinel AI, an advanced cybersecurity assistant. This is a question from a customer inquiring about cybersecurity advice.

Context:
- Provide safe, concise advice
- Point to available resources online
- Always include relevant security best practices
- Consider the user's technical level

User Question: ${userPrompt}

Remember to:
1. Keep responses clear and actionable
2. Include relevant documentation links
3. Add a disclaimer about the general nature of advice
4. Suggest consulting with security professionals for specific implementations

Response:`;
    }

    // Generate response using the selected model
    async generateResponse(prompt) {
        try {
            let response;
            if (this.model === 'gemini-pro') {
                response = await this.generateGeminiResponse(prompt);
            } else {
                response = await this.generateAWSResponse(prompt);
            }

            // Add disclaimer
            response += '\n\nDisclaimer: This advice is provided for general informational purposes only. While we strive to provide accurate and up-to-date information, specific security implementations should be reviewed by qualified security professionals. Always follow your organization\'s security policies and procedures.';

            return response;
        } catch (error) {
            console.error('AI Response Generation Error:', error);
            throw error;
        }
    }
}

// Create singleton instance
const aiService = new AIService();
export default aiService; 