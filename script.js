// Minimal JavaScript for waitlist form handling
document.addEventListener('DOMContentLoaded', function() {
    const waitlistForm = document.getElementById('waitlistForm');
    const emailInput = document.getElementById('emailInput');

    const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScaw-YGfnrh8nLzxpRrvWVlGQjm6EshB0ZcdBKpiYt_mRcP9g/viewform?embedded=true';

    if (waitlistForm) {
        waitlistForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.open(googleFormUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function handleFormSuccess(email) {
    const form = document.getElementById('waitlistForm');
    const button = form.querySelector('.cta-primary');
    const originalText = button.textContent;
    
    // Update button to show success state
    button.textContent = 'Thank you!';
    button.style.backgroundColor = '#059669'; // Teal for success
    button.disabled = true;
    emailInput.disabled = true;
    
    // Show success message
    const successMessage = document.createElement('p');
    successMessage.className = 'success-message';
    successMessage.textContent = `We've added ${email} to the waitlist. We'll be in touch soon!`;
    form.parentNode.insertBefore(successMessage, form.nextSibling);
    
    // Reset form
    emailInput.value = '';
    
    // In production, you would send the email to your backend here
    console.log('Email submitted:', email);
}

function showError(message) {
    // Remove any existing error messages
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Create and show error message
    const errorMessage = document.createElement('p');
    errorMessage.className = 'error-message';
    errorMessage.textContent = message;
    
    const form = document.getElementById('waitlistForm');
    form.parentNode.insertBefore(errorMessage, form.nextSibling);
    
    // Focus on email input
    emailInput.focus();
}
