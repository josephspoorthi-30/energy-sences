document.addEventListener('DOMContentLoaded', () => {

    // Central Data for Suggestions
    const suggestionsData = [
        {
            id: 'sug-1',
            title: 'Schedule HVAC Off-Peak',
            description: 'Running your air conditioner during non-peak hours (10 PM to 6 AM) reduces load on the grid and takes advantage of lower rate tariffs.',
            priority: 'high',
            category: 'appliance',
            savingsAmt: '$12.00',
            iconClass: 'icon-cyan',
            iconSvg: `<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>`,
            implemented: false
        },
        {
            id: 'sug-2',
            title: 'Unplug Standby Devices',
            description: 'Your Desktop PC and Entertainment Center draw "vampire power" while inactive. Use a smart strip to cut power automatically.',
            priority: 'medium',
            category: 'quick',
            savingsAmt: '$4.50',
            iconClass: 'icon-purple',
            iconSvg: `<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>`,
            implemented: false
        },
        {
            id: 'sug-3',
            title: 'Optimize Fridge Temp',
            description: 'Your refrigerator consumes excessive power. Raising the temperature by just 1°C can decrease energy usage by roughly 3%.',
            priority: 'low',
            category: 'appliance',
            savingsAmt: '$2.00',
            iconClass: 'icon-blue',
            iconSvg: `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>`,
            implemented: true
        },
        {
            id: 'sug-4',
            title: 'Switch to LED Bulbs',
            description: 'Lighting accounts for 15% of your usage. Upgrading remaining incandescent bulbs in the Hallway to LED saves considerable energy long term.',
            priority: 'high',
            category: 'quick',
            savingsAmt: '$9.00',
            iconClass: 'icon-yellow',
            iconSvg: `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`,
            implemented: false
        },
        {
            id: 'sug-5',
            title: 'Clean HVAC Filters',
            description: 'Dirty filters make your HVAC system work up to 15% harder. Clean or replace filters every month during heavy usage seasons.',
            priority: 'medium',
            category: 'appliance',
            savingsAmt: '$5.50',
            iconClass: 'icon-cyan',
            iconSvg: `<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>`,
            implemented: false
        },
        {
            id: 'sug-6',
            title: 'Cold Water Wash',
            description: 'Heating water accounts for 90% of a washing machine’s energy. Switching to cold water cycles reduces this drastically.',
            priority: 'medium',
            category: 'quick',
            savingsAmt: '$6.00',
            iconClass: 'icon-blue',
            iconSvg: `<circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line>`,
            implemented: false
        }
    ];

    const container = document.getElementById('suggestions-container');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Initial Render
    renderSuggestions(suggestionsData);

    // Event Delegation for marking completed
    container.addEventListener('click', (e) => {
        const btn = e.target.closest('.sug-btn');
        if (btn) {
            const card = btn.closest('.suggestion-card');
            const id = card.dataset.id;
            
            // Toggle State
            const sug = suggestionsData.find(s => s.id === id);
            if(sug) {
                sug.implemented = !sug.implemented;
                updateButtonState(btn, sug.implemented);
            }
        }
    });

    // Filtering Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterType = btn.dataset.filter;
            
            let filteredArray = [];
            if (filterType === 'all') {
                filteredArray = suggestionsData;
            } else if (filterType === 'high') {
                filteredArray = suggestionsData.filter(s => s.priority === 'high');
            } else {
                filteredArray = suggestionsData.filter(s => s.category === filterType);
            }
            
            renderSuggestions(filteredArray);
        });
    });

    function renderSuggestions(dataArray) {
        container.innerHTML = ''; // clear

        if (dataArray.length === 0) {
            container.innerHTML = `<div class="no-results">No suggestions found for this category.</div>`;
            return;
        }

        const fragment = document.createDocumentFragment();

        dataArray.forEach((sug, index) => {
            const card = document.createElement('div');
            card.className = `suggestion-card priority-${sug.priority}`;
            card.dataset.id = sug.id;
            card.style.animationDelay = `${index * 0.1}s`; // stagger animation

            const btnClass = sug.implemented ? 'sug-btn implemented' : 'sug-btn';
            const btnText = sug.implemented ? 
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Implemented' : 
                'Mark as Implemented';

            card.innerHTML = `
                <div class="sug-header">
                    <div class="sug-icon ${sug.iconClass}">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            ${sug.iconSvg}
                        </svg>
                    </div>
                    <div class="sug-badges">
                        <span class="badge ${sug.priority === 'high' ? 'badge-savings' : 'badge-tag'}" style="${sug.priority === 'high' ? '' : 'color: var(--text-secondary); background: rgba(255,255,255,0.05);'}">
                            ${sug.priority.toUpperCase()} PRIORITY
                        </span>
                        <span class="badge badge-savings">Save ${sug.savingsAmt}/mo</span>
                    </div>
                </div>
                <h3 class="sug-title">${sug.title}</h3>
                <p class="sug-desc">${sug.description}</p>
                <div class="sug-action">
                    <button class="${btnClass}">${btnText}</button>
                </div>
            `;
            fragment.appendChild(card);
        });

        container.appendChild(fragment);
    }

    function updateButtonState(btn, isImplemented) {
        if (isImplemented) {
            btn.className = 'sug-btn implemented';
            btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Implemented';
        } else {
            btn.className = 'sug-btn';
            btn.innerHTML = 'Mark as Implemented';
        }
    }
});

