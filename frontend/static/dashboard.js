document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Date Selectors
    initDateSelectors();

    // 2. Setup Chart.js Defaults
    setupChartDefaults();

    // 3. Initialize Charts
    initDailyUsageChart();
    initAppliancesChart();
    initMonthlyTrendChart();
    
    // Setup Range Buttons
    const rangeBtns = document.querySelectorAll('.chart-actions .btn-icon');
    rangeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            rangeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Simulate chart update
            animateValueUpdate('total-energy', 3000, 4500, 'kWh');
        });
    });
    
    // Simulate some logic on date change
    const daySelect = document.getElementById('day-select');
    const monthSelect = document.getElementById('month-select');
    const yearSelect = document.getElementById('year-select');

    [daySelect, monthSelect, yearSelect].forEach(select => {
        select.addEventListener('change', () => {
            // Animate values slightly to show it's updating
            animateValueUpdate('total-energy', 3000, 4500, 'kWh');
            animateValueUpdate('monthly-bill', 350, 600, '', '$');
            animateValueUpdate('energy-prediction', 3000, 4500, 'kWh');
            animateValueUpdate('carbon-footprint', 1.0, 2.5, 'Tons CO2');
        });
    });
});

function initDateSelectors() {
    // Populate Days (1-31)
    const daySelect = document.getElementById('day-select');
    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        const val = i.toString().padStart(2, '0');
        option.value = val;
        option.textContent = val;
        daySelect.appendChild(option);
    }
    
    // Populate Years (Last 5 years)
    const yearSelect = document.getElementById('year-select');
    const currentYear = new Date().getFullYear();
    for (let i = 0; i < 5; i++) {
        const option = document.createElement('option');
        const val = (currentYear - i).toString();
        option.value = val;
        option.textContent = val;
        yearSelect.appendChild(option);
    }
    
    // Set current date as default
    const now = new Date();
    daySelect.value = now.getDate().toString().padStart(2, '0');
    document.getElementById('month-select').value = (now.getMonth() + 1).toString().padStart(2, '0');
    yearSelect.value = now.getFullYear().toString();
}

function setupChartDefaults() {
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.9)';
    Chart.defaults.plugins.tooltip.titleColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.bodyColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(0, 246, 255, 0.2)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
}

function initDailyUsageChart() {
    const ctx = document.getElementById('dailyUsageChart').getContext('2d');
    
    // Gradient for line
    const gradientFill = ctx.createLinearGradient(0, 0, 0, 300);
    gradientFill.addColorStop(0, 'rgba(0, 246, 255, 0.4)');
    gradientFill.addColorStop(1, 'rgba(0, 246, 255, 0.0)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Energy Usage (kWh)',
                data: [42, 48, 55, 40, 65, 85, 75],
                borderColor: '#00f6ff',
                backgroundColor: gradientFill,
                borderWidth: 3,
                tension: 0.4,
                pointBackgroundColor: '#08121f',
                pointBorderColor: '#00f6ff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)',
                        drawBorder: false
                    },
                    border: { display: false }
                },
                x: {
                    grid: { display: false, drawBorder: false },
                    border: { display: false }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false,
            }
        }
    });
}

function initAppliancesChart() {
    const ctx = document.getElementById('appliancesChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['HVAC', 'Water Heating', 'Lighting', 'Appliances', 'Electronics'],
            datasets: [{
                data: [45, 15, 12, 18, 10],
                backgroundColor: [
                    '#00f6ff', // Cyan
                    '#0051ff', // Blue
                    '#10b981', // Green
                    '#f59e0b', // Yellow
                    '#ef4444'  // Red
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

function initMonthlyTrendChart() {
    const ctx = document.getElementById('monthlyTrendChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Energy Consumed (kWh)',
                data: [3200, 2800, 3100, 2900, 3400, 4200, 4800, 4500, 3800, 3100, 2900, 3450],
                backgroundColor: 'rgba(0, 81, 255, 0.6)',
                borderColor: '#0051ff',
                borderWidth: 1,
                borderRadius: 4,
                yAxisID: 'y'
            },
            {
                type: 'line',
                label: 'Bill Estimate ($)',
                data: [380, 340, 370, 350, 410, 520, 600, 560, 460, 370, 350, 485],
                borderColor: '#eab308',
                backgroundColor: '#eab308',
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 3,
                yAxisID: 'y1'
            }]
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
                    position: 'top',
                    labels: { usePointStyle: true, padding: 20 }
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: { display: true, text: 'Energy (kWh)', color: '#94a3b8' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    border: { display: false }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: { display: true, text: 'Bill ($)', color: '#94a3b8' },
                    grid: { drawOnChartArea: false },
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

// Helper to simulate data fetching on date change
function animateValueUpdate(elementId, min, max, suffix = '', prefix = '') {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    // Simulate loading
    el.innerHTML = '<span class="loader-inline" style="display:inline-block; width:20px; height:20px; border:2px solid rgba(255,255,255,0.3); border-top:2px solid #00f6ff; border-radius:50%; animation:spin 1s linear infinite;"></span>';
    
    setTimeout(() => {
        const isFloat = !Number.isInteger(min);
        const val = min + Math.random() * (max - min);
        const displayVal = isFloat ? val.toFixed(2) : Math.floor(val).toLocaleString();
        el.innerHTML = `${prefix}${displayVal} <span>${suffix}</span>`;
    }, 600);
}

