document.addEventListener('DOMContentLoaded', () => {
    
    // Simulate Data
    const appliancesData = [
        { name: 'Air Conditioner', power: 1500, hours: 8, efficiency: 'poor', rating: 30 },
        { name: 'Water Heater', power: 3000, hours: 2, efficiency: 'poor', rating: 25 },
        { name: 'Refrigerator', power: 400, hours: 24, efficiency: 'moderate', rating: 65 },
        { name: 'Washing Machine', power: 500, hours: 1.5, efficiency: 'efficient', rating: 85 },
        { name: 'Desktop PC', power: 250, hours: 6, efficiency: 'moderate', rating: 70 },
        { name: 'LED Lights (All)', power: 100, hours: 10, efficiency: 'efficient', rating: 95 },
        { name: 'Microwave', power: 1200, hours: 0.5, efficiency: 'moderate', rating: 60 }
    ];

    // Calculate Daily Usages (kWh)
    appliancesData.forEach(item => {
        item.dailyKwh = (item.power * item.hours) / 1000;
    });

    // Sort by daily usage descending
    const sortedByUsage = [...appliancesData].sort((a, b) => b.dailyKwh - a.dailyKwh);

    // Setup Chart Defaults
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.9)';
    Chart.defaults.plugins.tooltip.titleColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.bodyColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(0, 246, 255, 0.2)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;

    // Initialize Components
    initApplianceWiseChart(sortedByUsage);
    initTopConsumersChart(sortedByUsage);
    initEfficiencyRanking(appliancesData);
    initComparisonChart();

    // Re-trigger animations on select change to simulate data fetching
    document.getElementById('time-range').addEventListener('change', () => {
        // Just slightly modifying data to show reactivity
        const modifier = Math.random() * (1.2 - 0.8) + 0.8;
        const modifiedData = sortedByUsage.map(d => ({...d, dailyKwh: d.dailyKwh * modifier}));
        
        // Update Top Consumers Chart
        const barChart = Chart.getChart('topConsumersChart');
        barChart.data.datasets[0].data = modifiedData.map(d => d.dailyKwh);
        barChart.update();
        
        // Update Pie Chart
        const pieChart = Chart.getChart('applianceWiseChart');
        pieChart.data.datasets[0].data = modifiedData.map(d => d.dailyKwh);
        pieChart.update();
    });
});

function initApplianceWiseChart(data) {
    const ctx = document.getElementById('applianceWiseChart').getContext('2d');
    
    // Group smaller items into "Other" for cleaner pie chart
    const top5 = data.slice(0, 4);
    const others = data.slice(4);
    const otherKwh = others.reduce((sum, item) => sum + item.dailyKwh, 0);
    
    const labels = [...top5.map(d => d.name), 'Other Devices'];
    const values = [...top5.map(d => d.dailyKwh), otherKwh];

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values.map(v => v.toFixed(2)),
                backgroundColor: [
                    '#00f6ff', // Cyan
                    '#0051ff', // Blue
                    '#ef4444', // Red
                    '#f59e0b', // Yellow
                    '#10b981'  // Green
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { usePointStyle: true, padding: 15, font: { size: 11 } }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.label || '';
                            if (label) { label += ': '; }
                            label += context.raw + ' kWh';
                            return label;
                        }
                    }
                }
            }
        }
    });
}

function initTopConsumersChart(data) {
    const ctx = document.getElementById('topConsumersChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.map(d => d.name),
            datasets: [{
                label: 'Energy Consumed (kWh)',
                data: data.map(d => d.dailyKwh.toFixed(2)),
                backgroundColor: data.map(d => {
                    // Color code based on consumption (Red = High, Yellow = Med, Blue = Low)
                    if (d.dailyKwh > 5) return 'rgba(239, 68, 68, 0.8)'; // Red
                    if (d.dailyKwh > 2) return 'rgba(245, 158, 11, 0.8)'; // Yellow
                    return 'rgba(0, 246, 255, 0.8)'; // Cyan
                }),
                borderColor: 'transparent',
                borderWidth: 0,
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y', // Horizontal bar chart
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    border: { display: false },
                    title: { display: true, text: 'kWh per Unit Time', color: '#94a3b8' }
                },
                y: {
                    grid: { display: false },
                    border: { display: false },
                    ticks: { font: { size: 11 } }
                }
            }
        }
    });
}

function initEfficiencyRanking(data) {
    const listContainer = document.getElementById('efficiency-ranking');
    listContainer.innerHTML = '';
    
    // Sort by efficiency rating descending (100 = most efficient)
    const sortedByEfficiency = [...data].sort((a, b) => b.rating - a.rating);
    
    sortedByEfficiency.forEach((app, index) => {
        const item = document.createElement('div');
        item.className = `ranking-item ${app.efficiency}`;
        
        item.innerHTML = `
            <div class="rank-number">${index + 1}</div>
            <div class="rank-details">
                <h4>${app.name}</h4>
                <div class="meta">
                    <span>${app.power}W</span>
                    <span>Score: ${app.rating}/100</span>
                </div>
                <!-- Mini visualization of score -->
                <div class="score-bar">
                    <div class="score-fill" style="width: ${app.rating}%"></div>
                </div>
            </div>
        `;
        listContainer.appendChild(item);
    });
}

function initComparisonChart() {
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Cooling', 'Heating', 'Cooking', 'Lighting', 'Entertainment', 'Cleaning'],
            datasets: [{
                label: 'Your Usage',
                data: [85, 45, 60, 20, 35, 30],
                fill: true,
                backgroundColor: 'rgba(0, 246, 255, 0.2)',
                borderColor: '#00f6ff',
                pointBackgroundColor: '#00f6ff',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#00f6ff'
            }, {
                label: 'National Average',
                data: [65, 55, 50, 40, 45, 35],
                fill: true,
                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                borderColor: '#f59e0b',
                pointBackgroundColor: '#f59e0b',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#f59e0b'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: { color: '#f8fafc', font: { size: 11 } },
                    ticks: { display: false, backdropColor: 'transparent' }
                }
            },
            plugins: {
                legend: { position: 'bottom', labels: { usePointStyle: true } }
            }
        }
    });
}

