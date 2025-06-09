// Initialize charts when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeThreatChart();
    initializeSecurityScoreChart();
    initializeIncidentChart();
    initializeComplianceChart();
});

// Threat Detection Chart
function initializeThreatChart() {
    const ctx = document.getElementById('threatChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Detected Threats',
                data: [12, 19, 15, 25, 22, 30],
                borderColor: '#FF4B4B',
                backgroundColor: 'rgba(255, 75, 75, 0.1)',
                tension: 0.4,
                fill: true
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

// Security Score Chart
function initializeSecurityScoreChart() {
    const ctx = document.getElementById('securityScoreChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Score'],
            datasets: [{
                data: [85],
                backgroundColor: ['#4CAF50', '#E0E0E0'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '80%',
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Incident Response Chart
function initializeIncidentChart() {
    const ctx = document.getElementById('incidentChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Critical', 'High', 'Medium', 'Low'],
            datasets: [{
                label: 'Incidents',
                data: [2, 5, 8, 12],
                backgroundColor: [
                    '#FF4B4B',
                    '#FFA726',
                    '#FFD600',
                    '#66BB6A'
                ]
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

// Compliance Status Chart
function initializeComplianceChart() {
    const ctx = document.getElementById('complianceChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['GDPR', 'HIPAA', 'PCI DSS', 'ISO 27001', 'SOC 2'],
            datasets: [{
                label: 'Compliance Score',
                data: [90, 85, 75, 95, 80],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: '#36A2EB',
                pointBackgroundColor: '#36A2EB',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#36A2EB'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    }
                }
            }
        }
    });
}

// Refresh all charts
function refreshCharts() {
    // Add logic to fetch new data and update charts
    console.log('Refreshing charts...');
}

// Toggle fullscreen visualization
function toggleFullscreen(element) {
    if (!document.fullscreenElement) {
        element.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

// Add event listeners for control buttons
document.addEventListener('DOMContentLoaded', function() {
    const refreshButton = document.querySelector('.visualization-controls button[title="Refresh"]');
    const fullscreenButton = document.querySelector('.visualization-controls button[title="Full Screen"]');
    
    refreshButton.addEventListener('click', refreshCharts);
    fullscreenButton.addEventListener('click', () => {
        const visualizationPanel = document.querySelector('.visualization-panel');
        toggleFullscreen(visualizationPanel);
    });
}); 