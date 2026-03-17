document.addEventListener('DOMContentLoaded', () => {
    // Array to store appliances
    let appliances = [];

    // DOM Elements
    const form = document.getElementById('add-appliance-form');
    const container = document.getElementById('appliances-container');
    const emptyState = document.getElementById('empty-state');
    
    // Summary DOM Elements
    const sumCount = document.getElementById('summary-count');
    const sumEnergy = document.getElementById('summary-energy');
    const sumCost = document.getElementById('summary-cost');

    // Cost per kWh (in dollars)
    const costPerKwh = 0.15;

    // Fetch initial data
    const fetchAppliances = async () => {
        try {
            const res = await fetch(API_BASE_URL + '/api/appliances');
            const data = await res.json();
            // Map backend fields to frontend format
            appliances = data.map(app => ({
                id: app.id.toString(),
                name: app.name,
                powerRating: app.power_watts,
                hoursPerDay: app.daily_usage_hours,
                dailyEnergyKwh: (app.power_watts * app.daily_usage_hours) / 1000
            }));
            renderAppliances();
        } catch (error) {
            console.error('Error fetching appliances:', error);
        }
    };
    
    fetchAppliances();

    // Form Submit Event
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get Input Values
        const nameInput = document.getElementById('appliance-name');
        const powerInput = document.getElementById('appliance-power');
        const hoursInput = document.getElementById('appliance-hours');

        const name = nameInput.value.trim();
        const powerRating = parseFloat(powerInput.value);
        const hoursPerDay = parseFloat(hoursInput.value);

        if (!name || isNaN(powerRating) || isNaN(hoursPerDay)) return;
        
        const submitBtn = form.querySelector('.submit-btn');
        submitBtn.disabled = true;

        try {
            const res = await fetch(API_BASE_URL + '/api/appliances', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name,
                    power_watts: powerRating,
                    daily_usage_hours: hoursPerDay,
                    category: 'General',
                    efficiency_rating: 'Moderate'
                })
            });
            const data = await res.json();
            
            if (data.success) {
                // Add to array
                appliances.push({
                    id: data.id.toString(),
                    name,
                    powerRating,
                    hoursPerDay,
                    dailyEnergyKwh: (powerRating * hoursPerDay) / 1000
                });

                // Update UI
                renderAppliances();
                form.reset();
                nameInput.focus();
            }
        } catch (error) {
            console.error('Failed to add appliance:', error);
        } finally {
            submitBtn.disabled = false;
        }
    });

    // Delete Event Delegation
    container.addEventListener('click', async (e) => {
        const deleteBtn = e.target.closest('.delete-btn');
        if (deleteBtn) {
            const card = deleteBtn.closest('.device-card');
            const id = card.dataset.id;
            deleteBtn.disabled = true;
            
            try {
                const res = await fetch(`/api/appliances/${id}`, { method: 'DELETE' });
                const data = await res.json();
                if (data.success) {
                    appliances = appliances.filter(app => app.id !== id);
                    card.style.transform = 'scale(0.9)';
                    card.style.opacity = '0';
                    setTimeout(() => renderAppliances(), 300);
                }
            } catch (error) {
                console.error('Failed to delete appliance:', error);
                deleteBtn.disabled = false;
            }
        }
    });

    // Function to render appliances and update summary
    function renderAppliances() {
        // Toggle Empty State
        if (appliances.length === 0) {
            emptyState.style.display = 'flex';
            // Also clear cards that might be leftover
            Array.from(container.querySelectorAll('.device-card')).forEach(card => card.remove());
        } else {
            emptyState.style.display = 'none';
            
            // We'll re-render all for simplicity, creating a fragment
            const fragment = document.createDocumentFragment();
            
            appliances.forEach(app => {
                const card = document.createElement('div');
                card.className = 'device-card';
                card.dataset.id = app.id;
                
                card.innerHTML = `
                    <div class="device-header">
                        <div class="device-info">
                            <h4>${escapeHtml(app.name)}</h4>
                            <p>${app.powerRating}W • ${app.hoursPerDay} hrs/day</p>
                        </div>
                        <button class="delete-btn" aria-label="Delete appliance">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                    <div class="device-stats">
                        <div class="stat-item">
                            <span class="label">Daily Energy</span>
                            <span class="value">${app.dailyEnergyKwh.toFixed(2)} kWh</span>
                        </div>
                        <div class="stat-item">
                            <span class="label">Est. Cost</span>
                            <span class="value">$${(app.dailyEnergyKwh * costPerKwh).toFixed(2)}</span>
                        </div>
                    </div>
                `;
                fragment.appendChild(card);
            });
            
            // Clear existing cards (except empty state which is hidden)
            Array.from(container.querySelectorAll('.device-card')).forEach(card => card.remove());
            container.appendChild(fragment);
        }

        // Update Summary Panel
        updateSummary();
        
        // Optional persistence
        // localStorage.setItem('appliances', JSON.stringify(appliances));
    }

    // Function to update summary statistics
    function updateSummary() {
        const totalEnergy = appliances.reduce((sum, app) => sum + app.dailyEnergyKwh, 0);
        const totalCost = totalEnergy * costPerKwh;

        // Animate counter effect (basic approach)
        sumCount.textContent = appliances.length;
        sumEnergy.innerHTML = `${totalEnergy.toFixed(2)} <small>kWh</small>`;
        sumCost.textContent = `$${totalCost.toFixed(2)}`;
    }

    // Basic HTML escaping to prevent XSS
    function escapeHtml(unsafe) {
        return unsafe
             .replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;")
             .replace(/"/g, "&quot;")
             .replace(/'/g, "&#039;");
    }
});

