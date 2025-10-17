/**
 * Wireframe Page JavaScript
 * This file contains safe, well-commented JavaScript for the wireframe page
 * Includes input validation, error handling, and event listeners
 */

// ===================================
// Utility Functions
// ===================================

/**
 * Sanitizes user input to prevent XSS attacks
 * @param {string} input - The user input to sanitize
 * @returns {string} - Sanitized input safe for display
 */
function sanitizeInput(input) {
    // Create a temporary div element to leverage browser's HTML encoding
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

/**
 * Validates email format using regex
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if email is valid, false otherwise
 */
function isValidEmail(email) {
    // Regular expression for basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Displays feedback message to user
 * @param {string} message - Message to display
 * @param {string} type - Type of message ('success' or 'error')
 */
function showFeedback(message, type) {
    // Get the feedback element
    const feedbackElement = document.getElementById('formFeedback');
    
    // Ensure element exists before proceeding
    if (!feedbackElement) {
        console.error('Feedback element not found');
        return;
    }
    
    // Set the sanitized message
    feedbackElement.textContent = sanitizeInput(message);
    
    // Remove existing classes
    feedbackElement.className = 'form-feedback';
    
    // Add the appropriate class based on type
    if (type === 'success' || type === 'error') {
        feedbackElement.classList.add(type);
    }
    
    // Auto-hide feedback after 5 seconds
    setTimeout(() => {
        feedbackElement.style.display = 'none';
        feedbackElement.className = 'form-feedback';
    }, 5000);
}

// ===================================
// Event Listeners Setup
// ===================================

/**
 * Initialize all event listeners when DOM is fully loaded
 * Using DOMContentLoaded ensures all elements are available
 */
document.addEventListener('DOMContentLoaded', function() {
    // Safe DOM element selection with error handling
    const heroBtn = document.getElementById('heroBtn');
    const contactForm = document.getElementById('contactForm');
    
    // ===================================
    // Hero Button Event Handler
    // ===================================
    
    if (heroBtn) {
        /**
         * Handle hero button click
         * Scrolls smoothly to the contact section
         */
        heroBtn.addEventListener('click', function(event) {
            // Prevent default button behavior
            event.preventDefault();
            
            try {
                // Get contact section element
                const contactSection = document.querySelector('.contact-section');
                
                if (contactSection) {
                    // Smooth scroll to contact section
                    contactSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                } else {
                    console.warn('Contact section not found');
                }
            } catch (error) {
                // Log error but don't break the page
                console.error('Error scrolling to contact section:', error);
            }
        });
    } else {
        console.warn('Hero button not found');
    }
    
    // ===================================
    // Contact Form Event Handler
    // ===================================
    
    if (contactForm) {
        /**
         * Handle contact form submission
         * Validates inputs and provides user feedback
         */
        contactForm.addEventListener('submit', function(event) {
            // Prevent default form submission
            event.preventDefault();
            
            try {
                // Get form field values
                const nameInput = document.getElementById('name');
                const emailInput = document.getElementById('email');
                const messageInput = document.getElementById('message');
                
                // Validate that all required fields exist
                if (!nameInput || !emailInput || !messageInput) {
                    showFeedback('Form fields not found. Please refresh the page.', 'error');
                    return;
                }
                
                // Get and trim input values
                const name = nameInput.value.trim();
                const email = emailInput.value.trim();
                const message = messageInput.value.trim();
                
                // Validate name field
                if (name.length === 0) {
                    showFeedback('Please enter your name.', 'error');
                    nameInput.focus();
                    return;
                }
                
                // Validate name length
                if (name.length < 2) {
                    showFeedback('Name must be at least 2 characters long.', 'error');
                    nameInput.focus();
                    return;
                }
                
                // Validate email field
                if (email.length === 0) {
                    showFeedback('Please enter your email address.', 'error');
                    emailInput.focus();
                    return;
                }
                
                // Validate email format
                if (!isValidEmail(email)) {
                    showFeedback('Please enter a valid email address.', 'error');
                    emailInput.focus();
                    return;
                }
                
                // Validate message field
                if (message.length === 0) {
                    showFeedback('Please enter a message.', 'error');
                    messageInput.focus();
                    return;
                }
                
                // Validate message length
                if (message.length < 10) {
                    showFeedback('Message must be at least 10 characters long.', 'error');
                    messageInput.focus();
                    return;
                }
                
                // All validations passed - show success message
                showFeedback('Thank you for your message! We will get back to you soon.', 'success');
                
                // Reset form after successful submission
                contactForm.reset();
                
                // Log sanitized data for demonstration (in production, this would be sent to a server)
                console.log('Form submitted successfully with data:', {
                    name: sanitizeInput(name),
                    email: sanitizeInput(email),
                    message: sanitizeInput(message)
                });
                
            } catch (error) {
                // Handle any unexpected errors gracefully
                console.error('Error processing form submission:', error);
                showFeedback('An unexpected error occurred. Please try again later.', 'error');
            }
        });
    } else {
        console.warn('Contact form not found');
    }
    
    // ===================================
    // Navigation Link Smooth Scrolling
    // ===================================
    
    /**
     * Add smooth scrolling to all navigation links
     */
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(event) {
            // Get the href attribute
            const href = this.getAttribute('href');
            
            // Check if it's an internal anchor link
            if (href && href.startsWith('#')) {
                // Prevent default link behavior
                event.preventDefault();
                
                try {
                    // Get target element
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        // Smooth scroll to target
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                } catch (error) {
                    console.error('Error with smooth scrolling:', error);
                }
            }
        });
    });
    
    // Log successful initialization
    console.log('Wireframe page JavaScript initialized successfully');
});

// ===================================
// Error Handling
// ===================================

/**
 * Global error handler for uncaught errors
 * Prevents errors from breaking the entire page
 */
window.addEventListener('error', function(event) {
    console.error('Global error caught:', event.error);
    // Prevent default error handling in production
    // event.preventDefault();
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    // Prevent default error handling in production
    // event.preventDefault();
});
