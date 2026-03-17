document.addEventListener('DOMContentLoaded', () => {

    // Setup Chart Defaults
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.9)';
    Chart.defaults.plugins.tooltip.titleColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.bodyColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(16, 185, 129, 0.3)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;

    // Initialize CO2 Trend Chart
    initCO2TrendChart();
    
    // Simulate updating chart upon year select
    document.getElementById('carbon-year').addEventListener('change', () => {
        const chart = Chart.getChart('co2TrendChart');
        if (chart) {
            // Apply slight randomization to simulate new data
            const datasets = chart.data.datasets;
            
            datasets[0].data = datasets[0].data.map(val => val * (Math.random() * (1.1 - 0.9) + 0.9));
            // Keep target line same for visualization
            
            chart.update();
        }
    });
});

function initCO2TrendChart() {
    const ctx = document.getElementById('co2TrendChart').getContext('2d');
    
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Emissions in kg CO2 (simulated data)
    const emissionsData = [410, 390, 430, 385, 450, 520, 580, 540, 480, 395, 380, null];
    // Fill December with prediction
    
    // Target Line (e.g. 20% reduction goal from last year)
    const targetData = [400, 400, 400, 400, 400, 400, 400, 400, 400, 400, 400, 400];

    // Gradient for actual emissions
    const emissionsGradient = ctx.createLinearGradient(0, 0, 0, 350);
    // Green
    emissionsGradient.addColorStop(0, 'rgba(16, 185, 129, 0.5)');
    emissionsGradient.addColorStop(1, 'rgba(16, 185, 129, 0.0)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Actual CO2 Emissions (kg)',
                    data: emissionsData,
                    borderColor: '#10b981', // Emerald green
                    backgroundColor: emissionsGradient,
                    borderWidth: 3,
                    tension: 0.4,
                    pointBackgroundColor: '#08121f',
                    pointBorderColor: '#10b981',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    z: 2
                },
                {
                    label: 'Efficiency Target',
                    data: targetData,
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false,
                    tension: 0,
                    z: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    display: false // Using custom legend in HTML
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + Math.round(context.raw) + ' kg';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'CO2 Emissions (kg)', color: '#94a3b8' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    border: { display: false }
                },
                x: {
                    grid: { display: false },
                    border: { display: false }
                }
            }
        }
    });
}

