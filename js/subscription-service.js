const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

class SubscriptionService {
    constructor() {
        this.plans = {
            basic: {
                id: 'price_basic',
                name: 'Basic',
                price: 29,
                features: [
                    'Basic threat detection',
                    'Email support',
                    '5 API calls per minute',
                    'Basic reporting'
                ]
            },
            professional: {
                id: 'price_pro',
                name: 'Professional',
                price: 99,
                features: [
                    'Advanced threat detection',
                    'Priority support',
                    '20 API calls per minute',
                    'Advanced reporting',
                    'Custom integrations'
                ]
            },
            enterprise: {
                id: 'price_enterprise',
                name: 'Enterprise',
                price: 299,
                features: [
                    'Enterprise-grade security',
                    '24/7 dedicated support',
                    'Unlimited API calls',
                    'Custom reporting',
                    'White-label options',
                    'SLA guarantee'
                ]
            }
        };
    }

    // Create a Stripe Checkout Session
    async createCheckoutSession(planId, customerEmail) {
        try {
            const session = await stripe.checkout.sessions.create({
                payment_method_types: ['card'],
                line_items: [{
                    price: this.plans[planId].id,
                    quantity: 1,
                }],
                mode: 'subscription',
                success_url: `${process.env.FRONTEND_URL}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
                cancel_url: `${process.env.FRONTEND_URL}/pricing`,
                customer_email: customerEmail,
                metadata: {
                    planId: planId
                }
            });

            return session;
        } catch (error) {
            console.error('Stripe Checkout Error:', error);
            throw error;
        }
    }

    // Handle Stripe webhook events
    async handleWebhookEvent(event) {
        try {
            switch (event.type) {
                case 'checkout.session.completed':
                    await this.handleCheckoutComplete(event.data.object);
                    break;
                case 'customer.subscription.updated':
                    await this.handleSubscriptionUpdate(event.data.object);
                    break;
                case 'customer.subscription.deleted':
                    await this.handleSubscriptionCancellation(event.data.object);
                    break;
            }
        } catch (error) {
            console.error('Webhook Error:', error);
            throw error;
        }
    }

    // Get subscription details
    async getSubscriptionDetails(subscriptionId) {
        try {
            const subscription = await stripe.subscriptions.retrieve(subscriptionId);
            return {
                id: subscription.id,
                status: subscription.status,
                plan: subscription.items.data[0].price.nickname,
                currentPeriodEnd: new Date(subscription.current_period_end * 1000),
                cancelAtPeriodEnd: subscription.cancel_at_period_end
            };
        } catch (error) {
            console.error('Subscription Details Error:', error);
            throw error;
        }
    }

    // Cancel subscription
    async cancelSubscription(subscriptionId) {
        try {
            const subscription = await stripe.subscriptions.update(subscriptionId, {
                cancel_at_period_end: true
            });
            return subscription;
        } catch (error) {
            console.error('Subscription Cancellation Error:', error);
            throw error;
        }
    }

    // Get all available plans
    getPlans() {
        return this.plans;
    }

    // Handle successful checkout
    async handleCheckoutComplete(session) {
        // Implement your logic to update user subscription status
        // This could involve updating your database, sending welcome emails, etc.
        console.log('Checkout completed:', session);
    }

    // Handle subscription updates
    async handleSubscriptionUpdate(subscription) {
        // Implement your logic to handle subscription changes
        console.log('Subscription updated:', subscription);
    }

    // Handle subscription cancellation
    async handleSubscriptionCancellation(subscription) {
        // Implement your logic to handle subscription cancellations
        console.log('Subscription cancelled:', subscription);
    }
}

// Create singleton instance
const subscriptionService = new SubscriptionService();
module.exports = subscriptionService; 