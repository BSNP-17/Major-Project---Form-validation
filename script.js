// ============================================
// 👋 FRIENDLY FORM VALIDATION SYSTEM
// ============================================

// 🎯 Grab all the form pieces we need
const form = document.getElementById('validationForm');
const fullNameField = document.getElementById('fullName');
const emailField = document.getElementById('email');
const phoneField = document.getElementById('phone');
const passwordField = document.getElementById('password');
const confirmPasswordField = document.getElementById('confirmPassword');
const successPopup = document.getElementById('successMessage');

// 📝 Error message containers
const errorMessages = {
    fullName: document.getElementById('fullNameError'),
    email: document.getElementById('emailError'),
    phone: document.getElementById('phoneError'),
    password: document.getElementById('passwordError'),
    confirmPassword: document.getElementById('confirmPasswordError'),
};

// 👁️ Password visibility toggle buttons
const showPasswordBtn = document.getElementById('togglePassword');
const showConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');

// 🔄 Toggle password visibility (show/hide)
showPasswordBtn.addEventListener('click', (e) => {
    e.preventDefault();
    togglePasswordVisibility(passwordField, showPasswordBtn);
});

showConfirmPasswordBtn.addEventListener('click', (e) => {
    e.preventDefault();
    togglePasswordVisibility(confirmPasswordField, showConfirmPasswordBtn);
});

// 🔓 Helper function to show/hide password
function togglePasswordVisibility(field, button) {
    if (field.type === 'password') {
        field.type = 'text';
        button.textContent = '🙈';
    } else {
        field.type = 'password';
        button.textContent = '👁️';
    }
}

// ============================================
// ✅ VALIDATION FUNCTIONS (Smart Checks)
// ============================================

// 👤 Check full name (min 5 chars, no numbers)
function checkFullName(name) {
    if (!name || name.trim().length === 0) {
        return { isValid: false, error: 'Full name is required' };
    }
    if (name.trim().length < 5) {
        return { isValid: false, error: 'Full name must be at least 5 characters' };
    }
    if (/\d/.test(name)) {
        return { isValid: false, error: 'Full name cannot contain numbers' };
    }
    return { isValid: true, error: '' };
}

// 📧 Validate email format
function checkEmail(email) {
    if (!email || email.trim().length === 0) {
        return { isValid: false, error: 'Email is required' };
    }
    if (!email.includes('@')) {
        return { isValid: false, error: 'Email must contain @ symbol' };
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        return { isValid: false, error: 'Please enter a valid email address' };
    }
    return { isValid: true, error: '' };
}

// 📱 Check phone number (exactly 10 digits, no fake numbers)
function checkPhone(phone) {
    if (!phone || phone.trim().length === 0) {
        return { isValid: false, error: 'Phone number is required' };
    }
    if (!/^\d+$/.test(phone)) {
        return { isValid: false, error: 'Phone number must contain only digits' };
    }
    if (phone.length !== 10) {
        return { isValid: false, error: 'Phone number must be exactly 10 digits' };
    }
    // Block obvious fake numbers
    if (phone === '1234567890' || phone === '0123456789') {
        return { isValid: false, error: 'Please enter a real phone number' };
    }
    if (/^(.)\1+$/.test(phone)) {
        return { isValid: false, error: 'Phone number cannot have all same digits' };
    }
    return { isValid: true, error: '' };
}

// 💪 Rate password strength (weak/medium/strong)
function ratePasswordStrength(password) {
    let score = 0;
    let strength = 'weak';

    // Check different criteria
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*]/.test(password)) score++;

    if (score >= 4) strength = 'strong';
    else if (score >= 2) strength = 'medium';

    return strength;
}

// 🔐 Validate password (rules + security checks)
function checkPassword(password, fullName) {
    if (!password || password.trim().length === 0) {
        return { isValid: false, error: 'Password is required' };
    }
    if (password.toLowerCase() === 'password') {
        return { isValid: false, error: 'Password cannot be "password"' };
    }
    if (password.toLowerCase() === fullName.toLowerCase()) {
        return { isValid: false, error: 'Password cannot match your name' };
    }
    if (password.length < 8) {
        return { isValid: false, error: 'Password must be at least 8 characters' };
    }
    return { isValid: true, error: '' };
}

// 🔄 Check if passwords match
function checkPasswordMatch(password, confirmPassword) {
    if (!confirmPassword || confirmPassword.trim().length === 0) {
        return { isValid: false, error: 'Please confirm your password' };
    }
    if (password !== confirmPassword) {
        return { isValid: false, error: 'Passwords do not match' };
    }
    return { isValid: true, error: '' };
}

// 🎨 Show/hide error messages + update field styling
function showFieldError(field, errorBox, message) {
    if (message) {
        // Show error
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        errorBox.textContent = message;
        errorBox.classList.add('show');
    } else {
        // Clear error (success state)
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        errorBox.classList.remove('show');
    }
}

// ============================================
// ⌨️ LIVE VALIDATION (As User Types)
// ============================================

// 👤 Full name validation (real-time)
fullNameField.addEventListener('input', function() {
    const result = checkFullName(this.value);
    showFieldError(this, errorMessages.fullName, result.error);
    document.getElementById('fullNameCount').textContent = this.value.length;
    updateProgress();
});

// 📧 Email validation (real-time)
emailField.addEventListener('input', function() {
    const result = checkEmail(this.value);
    showFieldError(this, errorMessages.email, result.error);
    updateProgress();
});

// 📱 Phone validation (real-time)
phoneField.addEventListener('input', function() {
    const result = checkPhone(this.value);
    showFieldError(this, errorMessages.phone, result.error);
    updateProgress();
});

// 🔐 Password validation + strength meter (real-time)
passwordField.addEventListener('input', function() {
    const result = checkPassword(this.value, fullNameField.value);
    showFieldError(this, errorMessages.password, result.error);
    document.getElementById('passwordCount').textContent = this.value.length;

    // Update strength bars & checklist
    updatePasswordStrength(this.value);
    updatePasswordChecklist(this.value);
    updateProgress();
});

// 🔄 Confirm password match check (real-time)
confirmPasswordField.addEventListener('input', function() {
    const result = checkPasswordMatch(passwordField.value, this.value);
    showFieldError(this, errorMessages.confirmPassword, result.error);
    updateProgress();
});

// ============================================
// 💪 PASSWORD STRENGTH METER
// ============================================

// 📊 Update colorful strength bars
function updatePasswordStrength(password) {
    const bars = document.querySelectorAll('.strength-bar');
    const strengthLabel = document.getElementById('passwordStrength');
    const strength = ratePasswordStrength(password);

    if (password.length > 0) {
        // Show bars & label
        document.getElementById('strengthBars').classList.add('show');
        strengthLabel.classList.add('show', strength);
        strengthLabel.textContent = `Strength: ${strength.toUpperCase()}`;

        // Color the bars based on strength
        bars.forEach((bar, index) => {
            bar.classList.remove('weak', 'medium', 'strong');
            if (strength === 'weak' && index === 0) {
                bar.classList.add('weak');
            } else if (strength === 'medium' && index < 2) {
                bar.classList.add('medium');
            } else if (strength === 'strong') {
                bar.classList.add('strong');
            }
        });
    } else {
        // Hide when empty
        document.getElementById('strengthBars').classList.remove('show');
        strengthLabel.classList.remove('show');
    }
}

// ✅ Update password requirements checklist
function updatePasswordChecklist(password) {
    const requirements = {
        length: password.length >= 8,
        upper: /[A-Z]/.test(password),
        lower: /[a-z]/.test(password),
        number: /\d/.test(password),
    };

    // Update each checklist item
    Object.entries(requirements).forEach(([key, isMet]) => {
        const item = document.getElementById(`req-${key}`);
        if (item) {
            if (isMet) {
                item.classList.add('met');
            } else {
                item.classList.remove('met');
            }
        }
    });

    // Show checklist when typing starts
    const checklist = document.getElementById('passwordRequirements');
    if (password.length > 0) {
        checklist.classList.add('show');
    } else {
        checklist.classList.remove('show');
    }
}

// ============================================
// 📈 FORM PROGRESS BAR
// ============================================

// 📊 Update progress bar as fields validate
function updateProgress() {
    const allFields = [fullNameField, emailField, phoneField, passwordField, confirmPasswordField];
    let validFields = 0;

    allFields.forEach(field => {
        if (field.classList.contains('is-valid')) {
            validFields++;
        }
    });

    const progressPercent = (validFields / allFields.length) * 100;
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = `${progressPercent}%`;
}

// ============================================
// 🚀 FORM SUBMISSION
// ============================================

// 🎉 Handle form submission
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Don't actually submit

    // 🔍 Run all validations
    const nameCheck = checkFullName(fullNameField.value);
    const emailCheck = checkEmail(emailField.value);
    const phoneCheck = checkPhone(phoneField.value);
    const passwordCheck = checkPassword(passwordField.value, fullNameField.value);
    const matchCheck = checkPasswordMatch(passwordField.value, confirmPasswordField.value);

    // 📤 Show all errors at once
    showFieldError(fullNameField, errorMessages.fullName, nameCheck.error);
    showFieldError(emailField, errorMessages.email, emailCheck.error);
    showFieldError(phoneField, errorMessages.phone, phoneCheck.error);
    showFieldError(passwordField, errorMessages.password, passwordCheck.error);
    showFieldError(confirmPasswordField, errorMessages.confirmPassword, matchCheck.error);

    // 🎊 SUCCESS - All validations passed!
    if (nameCheck.isValid && emailCheck.isValid && phoneCheck.isValid && 
        passwordCheck.isValid && matchCheck.isValid) {

        // Clear any error messages
        document.querySelectorAll('.error-message').forEach(el => el.classList.remove('show'));
        
        // Show celebration popup (smooth & instant)
        const overlay = document.getElementById('successOverlay');
        const popup = document.getElementById('successMessage');
        
        overlay.classList.add('show');
        popup.classList.add('show');
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            overlay.classList.remove('show');
            popup.classList.remove('show');
        }, 3000);

        // Log success data
        console.log('🎉 Form submitted successfully!');
        console.log({
            fullName: fullNameField.value,
            email: emailField.value,
            phone: phoneField.value,
            password: '***hidden***',
        });
    } else {
        console.log('❌ Form has validation errors');
    }
});

// 🔄 Reset button - COMPLETE clean slate
document.getElementById('resetBtn').addEventListener('click', function() {
    console.log('🧹 Clearing form completely...');
    
    // 1️⃣ Reset ALL form fields to empty
    form.reset();
    
    // 2️⃣ Hide ALL error messages
    document.querySelectorAll('.error-message').forEach(errorBox => {
        errorBox.classList.remove('show');
        errorBox.textContent = '';
    });
    
    // 3️⃣ Reset ALL field styling (remove valid/invalid)
    [fullNameField, emailField, phoneField, passwordField, confirmPasswordField].forEach(field => {
        field.classList.remove('is-valid', 'is-invalid');
    });
    
    // 4️⃣ Reset character counters to 0
    document.getElementById('fullNameCount').textContent = '0';
    document.getElementById('passwordCount').textContent = '0';
    
    // 5️⃣ Hide ALL password suggestions & strength bars
    document.getElementById('strengthBars').classList.remove('show');
    document.getElementById('passwordStrength').classList.remove('show');
    document.getElementById('passwordRequirements').classList.remove('show');
    
    // 6️⃣ Reset ALL password checklist items
    ['length', 'upper', 'lower', 'number'].forEach(req => {
        const item = document.getElementById(`req-${req}`);
        if (item) {
            item.classList.remove('met');
        }
    });
    
    // 7️⃣ Hide checkmarks
    document.querySelectorAll('.field-checkmark').forEach(checkmark => {
        checkmark.style.display = 'none';
    });
    
    // 8️⃣ Reset password toggle icons
    showPasswordBtn.textContent = '👁️';
    showConfirmPasswordBtn.textContent = '👁️';
    passwordField.type = 'password';
    confirmPasswordField.type = 'password';
    
    // 9️⃣ RESET PROGRESS BAR to 0%
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = '0%';
    
    // 1️⃣0️⃣ Hide success popup
    const overlay = document.getElementById('successOverlay');
    const popup = document.getElementById('successMessage');
    overlay.classList.remove('show');
    popup.classList.remove('show');
    
    console.log('✅ Form completely reset!');
});
