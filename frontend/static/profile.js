document.addEventListener('DOMContentLoaded', async () => {
    // Load profile data
    try {
        const res = await fetch(API_BASE_URL + '/api/profile');
        const data = await res.json();
        populateForm(data);
    } catch (e) {
        console.error('Failed to load profile:', e);
    }

    // Avatar color picker
    const colorInput = document.getElementById('avatar-color');
    const avatarEl = document.getElementById('avatar-display');
    colorInput.addEventListener('input', () => {
        avatarEl.style.background = `linear-gradient(135deg, ${colorInput.value}, #00D97E)`;
        avatarEl.style.boxShadow = `0 8px 24px ${colorInput.value}55`;
    });

    // Save profile form
    document.getElementById('profile-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('save-btn');
        const status = document.getElementById('save-status');
        btn.disabled = true;

        const payload = {
            full_name: document.getElementById('full-name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            location: document.getElementById('location').value.trim(),
            bio: document.getElementById('bio').value.trim(),
            avatar_color: colorInput.value
        };

        try {
            const res = await fetch(API_BASE_URL + '/api/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.success) {
                showStatus(status, '✓ Saved successfully', 'success');
                // Update display name & avatar
                updateDisplayInfo(payload.full_name, null, payload.avatar_color);
            } else {
                showStatus(status, '✗ ' + (data.message || 'Save failed'), 'error');
            }
        } catch (err) {
            showStatus(status, '✗ Network error', 'error');
        } finally {
            btn.disabled = false;
        }
    });

    // Change password form
    document.getElementById('password-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('pwd-btn');
        const status = document.getElementById('pwd-status');
        const newPwd = document.getElementById('new-password').value;
        const curPwd = document.getElementById('current-password').value;

        if (newPwd.length < 6) {
            showStatus(status, '✗ Password must be at least 6 characters', 'error');
            return;
        }
        btn.disabled = true;
        try {
            const res = await fetch(API_BASE_URL + '/api/profile/password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ current_password: curPwd, new_password: newPwd })
            });
            const data = await res.json();
            if (data.success) {
                showStatus(status, '✓ Password updated', 'success');
                document.getElementById('password-form').reset();
            } else {
                showStatus(status, '✗ ' + (data.message || 'Failed'), 'error');
            }
        } catch (err) {
            showStatus(status, '✗ Network error', 'error');
        } finally {
            btn.disabled = false;
        }
    });

    function populateForm(data) {
        document.getElementById('full-name').value = data.full_name || '';
        document.getElementById('email-display').value = data.email || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('location').value = data.location || '';
        document.getElementById('bio').value = data.bio || '';
        if (data.avatar_color) {
            colorInput.value = data.avatar_color;
            avatarEl.style.background = `linear-gradient(135deg, ${data.avatar_color}, #00D97E)`;
            avatarEl.style.boxShadow = `0 8px 24px ${data.avatar_color}55`;
        }
        document.getElementById('stat-appliances').textContent = data.appliance_count ?? '0';
        document.getElementById('stat-joined').textContent = data.member_since || 'N/A';
        updateDisplayInfo(data.full_name, data.email, data.avatar_color);
    }

    function updateDisplayInfo(name, email, color) {
        const displayName = name || 'Anonymous User';
        document.getElementById('display-name').textContent = displayName;
        if (email) document.getElementById('display-email').textContent = email;
        // Compute initials
        const initials = displayName.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
        document.getElementById('avatar-initials').textContent = initials || '?';
        if (color) {
            avatarEl.style.background = `linear-gradient(135deg, ${color}, #00D97E)`;
        }
    }

    function showStatus(el, msg, type) {
        el.textContent = msg;
        el.className = 'save-status ' + type;
        setTimeout(() => { el.className = 'save-status'; el.textContent = ''; }, 3000);
    }
});

