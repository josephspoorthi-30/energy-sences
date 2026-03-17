document.addEventListener('DOMContentLoaded', () => {

    // Setup Chart Defaults
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.9)';
    Chart.defaults.plugins.tooltip.titleColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.bodyColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(139, 92, 246, 0.3)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;

    // Initialize the line chart with prediction areas
    initForecastChart();

    // Report button
    document.querySelector('.action-btn-outline')?.addEventListener('click', () => {
        alert('Generating Deep AI Energy Report... This may take a few seconds.');
    });
});

function initForecastChart() {
    const ctx = document.getElementById('forecastChart').getContext('2d');
    
    // Generate X-Axis Labels (15 past days, 15 future days)
    const labels = [];
    const today = new Date();
    today.setHours(0,0,0,0);
    
    for (let i = -15; i <= 15; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() + i);
        labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }

    // Generate Data arrays
    const actualData = [];
    const predictedData = [];
    const upperConfidence = [];
    const lowerConfidence = [];
    
    // Simulate Data Generation
    let baseUsage = 35; // Daily kWh base
    
    for (let i = 0; i < 31; i++) {
        // Add some noise and a slight trend
        let currentDayValue = baseUsage + (Math.sin(i * 0.5) * 5) + (Math.random() * 4 - 2);
        
        if (i <= 15) {
            // Past data (Actuals)
            actualData.push(currentDayValue);
            predictedData.push(null); // No prediction for past
            upperConfidence.push(null);
            lowerConfidence.push(null);
            
            // Connect the line at the junction (Today)
            if (i === 15) {
                predictedData[15] = currentDayValue;
                upperConfidence[15] = currentDayValue;
                lowerConfidence[15] = currentDayValue;
            }
        } else {
            // Future data (Predicted)
            actualData.push(null); // No actuals for future
            
            // Artificial trend downwards (AI saving suggestion simulation)
            currentDayValue -= (i - 15) * 0.1;
            
            predictedData.push(currentDayValue);
            
            // Widening confidence interval over time (uncertainty)
            const uncertainty = (i - 15) * 0.8;
            upperConfidence.push(currentDayValue + uncertainty);
            lowerConfidence.push(currentDayValue - uncertainty);
        }
    }

    // Gradient for the actual line fill
    const actualGradient = ctx.createLinearGradient(0, 0, 0, 400);
    actualGradient.addColorStop(0, 'rgba(0, 246, 255, 0.3)');
    actualGradient.addColorStop(1, 'rgba(0, 246, 255, 0.0)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                // 1. Actual Historical Data
                {
                    label: 'Actual Usage (kWh)',
                    data: actualData,
                    borderColor: '#00f6ff',
                    backgroundColor: actualGradient,
                    borderWidth: 3,
                    tension: 0.4,
                    pointRadius: 0, // hide dots for cleaner look
                    pointHoverRadius: 6,
                    fill: true,
                    order: 1
                },
                // 2. Predicted Data Line
                {
                    label: 'AI Predicted Usage (kWh)',
                    data: predictedData,
                    borderColor: '#a78bfa', // Purple
                    borderWidth: 3,
                    borderDash: [5, 5],
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    fill: false,
                    order: 2
                },
                // 3. Confidence Interval (Upper bound)
                {
                    label: 'Upper Bound',
                    data: upperConfidence,
                    borderColor: 'transparent',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)', // Light purple fill
                    borderWidth: 0,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: '+1', // Fill down to the next dataset (lower confidence)
                    order: 3,
                    tooltip: false // Don't show in tooltip
                },
                // 4. Confidence Interval (Lower bound)
                {
                    label: 'Lower Bound',
                    data: lowerConfidence,
                    borderColor: 'transparent',
                    backgroundColor: 'transparent',
                    borderWidth: 0,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false,
                    order: 4,
                    tooltip: false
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
                    display: false // We use our custom HTML legend
                },
                annotation: {
                    annotations: {
                        todayLine: {
                            type: 'line',
                            xMin: 15,
                            xMax: 15,
                            borderColor: 'rgba(255, 255, 255, 0.3)',
                            borderWidth: 1,
                            borderDash: [3, 3],
                            label: {
                                display: true,
                                content: 'Today',
                                position: 'start',
                                backgroundColor: 'rgba(0,0,0,0.5)',
                                color: '#fff',
                                font: { size: 10 }
                            }
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: { display: true, text: 'Energy (kWh)', color: '#94a3b8' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    border: { display: false }
                },
                x: {
                    grid: { display: false },
                    border: { display: false },
                    ticks: {
                        maxTicksLimit: 10
                    }
                }
            }
        }
    });
}

