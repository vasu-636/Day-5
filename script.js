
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

// ====================== LocalStorage Functions ======================

// Get all users from localStorage
function getAllUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

// Save all users to localStorage
function saveAllUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Add a new user
function addUser(fullName, email, password) {
    const users = getAllUsers();
    users.push({
        id: Date.now(),
        fullName,
        email,
        password,
        createdAt: new Date().toLocaleString()
    });
    saveAllUsers(users);
}

// Find user by email
function findUserByEmail(email) {
    const users = getAllUsers();
    return users.find(user => user.email === email);
}

// Check if email exists
function emailExists(email) {
    return findUserByEmail(email) !== undefined;
}

// Verify login credentials
function verifyLogin(email, password) {
    const user = findUserByEmail(email);
    if (!user) {
        return { valid: false, message: 'Email not registered' };
    }
    if (user.password !== password) {
        return { valid: false, message: 'Incorrect password' };
    }
    return { valid: true, message: '', user };
}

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
        const showIcon = button.querySelector('.show-icon');
        const hideIcon = button.querySelector('.hide-icon');

        if (input.type === 'password') {
            input.type = 'text';
            showIcon.classList.add('hidden');
            hideIcon.classList.remove('hidden');
        } else {
            input.type = 'password';
            showIcon.classList.remove('hidden');
            hideIcon.classList.add('hidden');
        }
    });
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginEmailInput.value;
    const password = loginPasswordInput.value;

    // Validate email format
    const emailValidation = validateEmail(email);
    displayError('login-email', emailValidation.message);

    // Validate password format
    const passwordValidation = validatePassword(password);
    displayError('login-password', passwordValidation.message);

    // If format validation passes, check stored credentials
    if (emailValidation.valid && passwordValidation.valid) {
        const loginVerification = verifyLogin(email, password);

        if (!loginVerification.valid) {
            // Show credential error
            displayError('login-email', loginVerification.message);
        } else {
            // Login successful
            const formData = {
                email: email,
                password: password,
                rememberMe: document.getElementById('remember-me').checked,
                user: loginVerification.user
            };

            console.log('Login Successful:', formData);
            showSuccessMessage('Login Successful!', `Welcome back, ${loginVerification.user.fullName}!`);

            loginForm.reset();
            loginEmailInput.classList.remove('success');
            loginPasswordInput.classList.remove('success');
        }
    }
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = signupNameInput.value;
    const email = signupEmailInput.value;
    const password = signupPasswordInput.value;
    const confirmPassword = signupConfirmInput.value;

    const nameValidation = validateName(fullName);
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);
    const confirmValidation = validateConfirmPassword(password, confirmPassword);
    const termsValid = termsCheckbox.checked;

    displayError('signup-name', nameValidation.message);
    displayError('signup-email', emailValidation.message);
    displayError('signup-password', passwordValidation.message);
    displayError('signup-confirm', confirmValidation.message);

    if (!termsValid) {
        termsCheckbox.parentElement.style.borderLeft = '2px solid #dc3545';
        termsCheckbox.parentElement.style.paddingLeft = '8px';
        setTimeout(() => {
            termsCheckbox.parentElement.style.borderLeft = 'none';
            termsCheckbox.parentElement.style.paddingLeft = '0';
        }, 3000);
    }

    // Check all validations
    if (
        nameValidation.valid &&
        emailValidation.valid &&
        passwordValidation.valid &&
        confirmValidation.valid &&
        termsValid
    ) {
        // Check if email already exists
        if (emailExists(email)) {
            displayError('signup-email', 'Email already registered. Please use a different email or login.');
            return;
        }

        // Save user to localStorage
        addUser(fullName, email, password);

        const formData = {
            fullName: fullName,
            email: email,
            password: password,
            terms: termsValid
        };

        console.log('Account Created:', formData);
        showSuccessMessage('Account Created!', `Welcome ${fullName}! Your account has been created successfully.`);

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
console.log('Storage: Credentials stored in localStorage for login validation');
console.log('');
console.log('📝 Test Credentials:');
console.log('To view stored users: console.log(getAllUsers())');
console.log('To clear all users: localStorage.removeItem("users")');
