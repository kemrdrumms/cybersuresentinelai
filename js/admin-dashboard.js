import dataService from './data-service.js';

class AdminDashboard {
    constructor() {
        this.initializeDashboard();
        this.setupEventListeners();
    }

    initializeDashboard() {
        // Subscribe to dashboard updates
        dataService.subscribeToDashboard((data) => {
            this.updateDashboardUI(data);
        });
    }

    setupEventListeners() {
        // Add any event listeners for dashboard interactions
        document.getElementById('refresh-dashboard')?.addEventListener('click', () => {
            this.refreshDashboard();
        });
    }

    updateDashboardUI(data) {
        // Update threat statistics
        this.updateThreatStats(data);
        
        // Update system health
        this.updateSystemHealth(data.systemHealth);
        
        // Update recent alerts
        this.updateRecentAlerts(data.recentAlerts);
        
        // Update threat trends chart
        this.updateThreatTrendsChart(data.threatTrends);
    }

    updateThreatStats(data) {
        document.getElementById('total-threats').textContent = data.totalThreats;
        document.getElementById('active-alerts').textContent = data.activeAlerts;
        document.getElementById('resolved-threats').textContent = data.resolvedThreats;
    }

    updateSystemHealth(health) {
        const healthElements = {
            cpu: document.getElementById('cpu-usage'),
            memory: document.getElementById('memory-usage'),
            storage: document.getElementById('storage-usage'),
            network: document.getElementById('network-usage')
        };

        for (const [metric, element] of Object.entries(healthElements)) {
            if (element) {
                const value = health[metric];
                element.textContent = `${value}%`;
                element.style.width = `${value}%`;
                
                // Update color based on usage
                if (value > 90) {
                    element.style.backgroundColor = '#ef4444'; // Red
                } else if (value > 70) {
                    element.style.backgroundColor = '#f59e0b'; // Yellow
                } else {
                    element.style.backgroundColor = '#10b981'; // Green
                }
            }
        }
    }

    updateRecentAlerts(alerts) {
        const alertsContainer = document.getElementById('recent-alerts');
        if (!alertsContainer) return;

        alertsContainer.innerHTML = alerts.map(alert => `
            <div class="alert-item ${alert.severity}">
                <div class="alert-header">
                    <span class="alert-title">${alert.title}</span>
                    <span class="alert-time">${this.formatTime(alert.timestamp)}</span>
                </div>
                <p class="alert-description">${alert.description}</p>
                <div class="alert-actions">
                    <button onclick="handleAlertAction('${alert.id}', 'acknowledge')">Acknowledge</button>
                    <button onclick="handleAlertAction('${alert.id}', 'resolve')">Resolve</button>
                </div>
            </div>
        `).join('');
    }

    updateThreatTrendsChart(trends) {
        const ctx = document.getElementById('threat-trends-chart')?.getContext('2d');
        if (!ctx) return;

        // Update chart data
        if (this.threatTrendsChart) {
            this.threatTrendsChart.data.labels = trends.map(t => t.timestamp);
            this.threatTrendsChart.data.datasets[0].data = trends.map(t => t.count);
            this.threatTrendsChart.update();
        } else {
            this.initializeThreatTrendsChart(ctx, trends);
        }
    }

    initializeThreatTrendsChart(ctx, trends) {
        this.threatTrendsChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: trends.map(t => t.timestamp),
                datasets: [{
                    label: 'Threats Detected',
                    data: trends.map(t => t.count),
                    borderColor: '#4299e1',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(66, 153, 225, 0.1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleTimeString();
    }

    refreshDashboard() {
        // Trigger a refresh of dashboard data
        fetch('/api/dashboard/refresh', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        }).catch(error => {
            console.error('Failed to refresh dashboard:', error);
        });
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AdminDashboard();
}); 