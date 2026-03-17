document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const heading = document.getElementById('login-heading');
    const subText = document.querySelector('.sub-text');
    let isLogin = true;

    // Handle Login/Signup toggle
    const toggleAuth = (e) => {
        if (e) e.preventDefault();
        isLogin = !isLogin;
        
        if (isLogin) {
            loginForm.style.display = 'block';
            signupForm.style.display = 'none';
            heading.textContent = 'Energy Sences';
            subText.textContent = 'Please enter your details to sign in.';
        } else {
            loginForm.style.display = 'none';
            signupForm.style.display = 'block';
            heading.textContent = 'Create Account';
            subText.textContent = 'Join Energy Sences to analyze your electricity conduction.';
        }
        
        const footer = document.getElementById('auth-footer');
        if (isLogin) {
            footer.innerHTML = '<p>Don\'t have an account? <a href="#" class="signup-link" id="toggle-auth">Sign up</a></p>';
        } else {
            footer.innerHTML = '<p>Already have an account? <a href="#" class="signup-link" id="toggle-auth">Sign in</a></p>';
        }
        
        document.getElementById('toggle-auth').addEventListener('click', toggleAuth);
    };

    const toggleBtn = document.getElementById('toggle-auth');
    if (toggleBtn) toggleBtn.addEventListener('click', toggleAuth);

    // Submit behavior fetching from actual backend
    const handleAuthSubmit = async (e, formType) => {
        e.preventDefault();
        const isLoginForm = formType === 'login';
        const btn = document.getElementById(isLoginForm ? 'submit-btn' : 'signup-submit-btn');
        const btnTxt = btn.querySelector('.btn-text');
        const ldr = btn.querySelector('.loader');
        
        const emailId = isLoginForm ? 'email' : 'signup-email';
        const passwordId = isLoginForm ? 'password' : 'signup-password';
        const email = document.getElementById(emailId).value;
        const password = document.getElementById(passwordId).value;
        const remember = isLoginForm ? (document.getElementById('remember')?.checked || false) : false;

        btnTxt.style.opacity = '0';
        ldr.classList.remove('hidden');
        btn.disabled = true;
        
        try {
            const response = await fetch(`/${formType}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, remember })
            });

            const data = await response.json();
            
            if (response.ok && data.success) {
                btn.style.background = '#10b981';
                ldr.classList.add('hidden');
                btnTxt.textContent = 'Success!';
                btnTxt.style.opacity = '1';
                setTimeout(() => window.location.href = data.redirect || '/dashboard', 600);
            } else {
                alert(data.message || 'Authentication failed');
                btn.disabled = false;
                ldr.classList.add('hidden');
                btnTxt.style.opacity = '1';
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred connecting to the server.');
            btn.disabled = false;
            ldr.classList.add('hidden');
            btnTxt.style.opacity = '1';
        }
    };

    loginForm.addEventListener('submit', (e) => handleAuthSubmit(e, 'login'));
    signupForm.addEventListener('submit', (e) => handleAuthSubmit(e, 'signup'));

    // Forgot password placeholder
    document.querySelector('.forgot-password')?.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Password recovery feature coming soon!');
    });
});

