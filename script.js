
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const toSignup = document.getElementById('toSignup');
const toLogin = document.getElementById('toLogin');

const loginEmailInput = document.getElementById('login-email');
const loginPasswordInput = document.getElementById('login-password');

const signupNameInput = document.getElementById('signup-name');
const signupEmailInput = document.getElementById('signup-email');
const signupPasswordInput = document.getElementById('signup-password');
const signupConfirmInput = document.getElementById('signup-confirm');
const termsCheckbox = document.getElementById('terms');

const successMessage = document.getElementById('successMessage');
const successText = document.getElementById('successText');
const closeSuccess = document.getElementById('closeSuccess');

const validationRules = {
    email: {
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Please enter a valid email address'
    },
    password: {
        minLength: 8,
        message: 'Password must be at least 8 characters long'
    },
    name: {
        minLength: 2,
        pattern: /^[a-zA-Z\s]+$/,
        message: 'Name must contain at least 2 characters and only letters'
    }
};

function calculatePasswordStrength(password) {
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;

    if (strength <= 2) return 'weak';
    if (strength <= 4) return 'medium';
    return 'strong';
}

function updatePasswordStrength(passwordValue) {
    const strengthFill = document.getElementById('strength-fill');
    const strengthText = document.getElementById('strength-text');

    if (!passwordValue) {
        strengthFill.className = 'strength-fill';
        strengthText.textContent = 'Password strength: —';
        return;
    }

    const strength = calculatePasswordStrength(passwordValue);

    strengthFill.className = `strength-fill ${strength}`;
    strengthText.textContent = `Password strength: ${strength.charAt(0).toUpperCase() + strength.slice(1)}`;
}

function validateEmail(email) {
    if (!email.trim()) {
        return { valid: false, message: 'Email is required' };
    }

    if (!validationRules.email.pattern.test(email)) {
        return { valid: false, message: validationRules.email.message };
    }

    return { valid: true, message: '' };
}

function validatePassword(password, minLength = validationRules.password.minLength) {
    if (!password.trim()) {
        return { valid: false, message: 'Password is required' };
    }

    if (password.length < minLength) {
        return { valid: false, message: `Password must be at least ${minLength} characters long` };
    }

    return { valid: true, message: '' };
}

function validateName(name) {
    if (!name.trim()) {
        return { valid: false, message: 'Full name is required' };
    }

    if (name.trim().length < validationRules.name.minLength) {
        return { valid: false, message: 'Name must be at least 2 characters long' };
    }

    if (!validationRules.name.pattern.test(name)) {
        return { valid: false, message: 'Name can only contain letters and spaces' };
    }

    return { valid: true, message: '' };
}

function validateConfirmPassword(password, confirmPassword) {
    if (!confirmPassword.trim()) {
        return { valid: false, message: 'Please confirm your password' };
    }

    if (password !== confirmPassword) {
        return { valid: false, message: 'Passwords do not match' };
    }

    return { valid: true, message: '' };
}

function displayError(inputId, errorMessage) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}-error`);

    if (errorMessage) {
        input.classList.remove('success');
        input.classList.add('error');
        errorElement.textContent = errorMessage;
    } else {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.textContent = '';
    }
}

loginEmailInput.addEventListener('blur', () => {
    const validation = validateEmail(loginEmailInput.value);
    displayError('login-email', validation.message);
});

loginEmailInput.addEventListener('input', () => {
    if (loginEmailInput.classList.contains('error')) {
        const validation = validateEmail(loginEmailInput.value);
        if (validation.valid) {
            displayError('login-email', '');
        }
    }
});

loginPasswordInput.addEventListener('blur', () => {
    const validation = validatePassword(loginPasswordInput.value);
    displayError('login-password', validation.message);
});

loginPasswordInput.addEventListener('input', () => {
    if (loginPasswordInput.classList.contains('error')) {
        const validation = validatePassword(loginPasswordInput.value);
        if (validation.valid) {
            displayError('login-password', '');
        }
    }
});

signupNameInput.addEventListener('blur', () => {
    const validation = validateName(signupNameInput.value);
    displayError('signup-name', validation.message);
});

signupNameInput.addEventListener('input', () => {
    if (signupNameInput.classList.contains('error')) {
        const validation = validateName(signupNameInput.value);
        if (validation.valid) {
            displayError('signup-name', '');
        }
    }
});

signupEmailInput.addEventListener('blur', () => {
    const validation = validateEmail(signupEmailInput.value);
    displayError('signup-email', validation.message);
});

signupEmailInput.addEventListener('input', () => {
    if (signupEmailInput.classList.contains('error')) {
        const validation = validateEmail(signupEmailInput.value);
        if (validation.valid) {
            displayError('signup-email', '');
        }
    }
});

signupPasswordInput.addEventListener('blur', () => {
    const validation = validatePassword(signupPasswordInput.value);
    displayError('signup-password', validation.message);
});

signupPasswordInput.addEventListener('input', () => {
    updatePasswordStrength(signupPasswordInput.value);

    if (signupPasswordInput.classList.contains('error')) {
        const validation = validatePassword(signupPasswordInput.value);
        if (validation.valid) {
            displayError('signup-password', '');
        }
    }

    if (signupConfirmInput.value) {
        const confirmValidation = validateConfirmPassword(
            signupPasswordInput.value,
            signupConfirmInput.value
        );
        displayError('signup-confirm', confirmValidation.message);
    }
});

signupConfirmInput.addEventListener('blur', () => {
    const validation = validateConfirmPassword(
        signupPasswordInput.value,
        signupConfirmInput.value
    );
    displayError('signup-confirm', validation.message);
});

signupConfirmInput.addEventListener('input', () => {
    if (signupConfirmInput.classList.contains('error')) {
        const validation = validateConfirmPassword(
            signupPasswordInput.value,
            signupConfirmInput.value
        );
        if (validation.valid) {
            displayError('signup-confirm', '');
        }
    }
});

document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = button.getAttribute('data-target');
        const input = document.getElementById(targetId);

        if (input.type === 'password') {
            input.type = 'text';
            button.innerHTML = '<span class="eye-icon">🙈</span>';
        } else {
            input.type = 'password';
            button.innerHTML = '<span class="eye-icon">👁️</span>';
        }
    });
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    const emailValidation = validateEmail(loginEmailInput.value);
    const passwordValidation = validatePassword(loginPasswordInput.value);

    displayError('login-email', emailValidation.message);
    displayError('login-password', passwordValidation.message);

    if (emailValidation.valid && passwordValidation.valid) {
        const formData = {
            email: loginEmailInput.value,
            password: loginPasswordInput.value,
            rememberMe: document.getElementById('remember-me').checked
        };

        console.log('Login Data:', formData);
        showSuccessMessage('Login Successful!', `Welcome back, ${formData.email}!`);

        loginForm.reset();
        loginEmailInput.classList.remove('success');
        loginPasswordInput.classList.remove('success');
    }
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameValidation = validateName(signupNameInput.value);
    const emailValidation = validateEmail(signupEmailInput.value);
    const passwordValidation = validatePassword(signupPasswordInput.value);
    const confirmValidation = validateConfirmPassword(
        signupPasswordInput.value,
        signupConfirmInput.value
    );
    const termsValid = termsCheckbox.checked;

    displayError('signup-name', nameValidation.message);
    displayError('signup-email', emailValidation.message);
    displayError('signup-password', passwordValidation.message);
    displayError('signup-confirm', confirmValidation.message);

    if (!termsValid) {
        termsCheckbox.parentElement.style.borderLeft = '2px solid #e74c3c';
        termsCheckbox.parentElement.style.paddingLeft = '8px';
        setTimeout(() => {
            termsCheckbox.parentElement.style.borderLeft = 'none';
            termsCheckbox.parentElement.style.paddingLeft = '0';
        }, 3000);
    }

    if (
        nameValidation.valid &&
        emailValidation.valid &&
        passwordValidation.valid &&
        confirmValidation.valid &&
        termsValid
    ) {
        const formData = {
            fullName: signupNameInput.value,
            email: signupEmailInput.value,
            password: signupPasswordInput.value,
            terms: termsCheckbox.checked
        };

        console.log('Signup Data:', formData);
        showSuccessMessage('Account Created!', `Welcome ${formData.fullName}! Your account has been created successfully.`);

        signupForm.reset();
        signupNameInput.classList.remove('success');
        signupEmailInput.classList.remove('success');
        signupPasswordInput.classList.remove('success');
        signupConfirmInput.classList.remove('success');
        updatePasswordStrength('');
    }
});


function showSuccessMessage(title, message) {
    successText.parentElement.querySelector('h3').textContent = title;
    successText.textContent = message;
    successMessage.classList.remove('hidden');
}

closeSuccess.addEventListener('click', () => {
    successMessage.classList.add('hidden');
});

toSignup.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.remove('active');
    signupForm.classList.add('active');
});

toLogin.addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
});

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('link-btn')) {
        e.preventDefault();
    }
});

console.log('✓ Form Validation Script Loaded Successfully');
console.log('Features: Real-time validation, Password strength meter, Error messages');
