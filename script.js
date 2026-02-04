/**
 * =====================================================
 * Old Greenbrier Restaurant - Main JavaScript File
 * Contains all interactive functionality for the website
 * =====================================================
 */

// Wait for DOM to be fully loaded before initializing
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initDarkMode();
    initMobileMenu();
    initImageSlider();
    initCateringCalculator();
    initContactFormValidation();
    initServicesTabs();
    initFAQAccordion();
    initScrollToTop();
    initFloatInAnimations();
});

/**
 * =====================================================
 * FUNCTION 1: Dark Mode Toggle
 * Purpose: Allows users to switch between light and dark themes
 * Persists user preference using localStorage
 * =====================================================
 */
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // Check if dark mode preference exists in localStorage
    const savedTheme = localStorage.getItem('theme');
    
    // Apply saved theme or check system preference
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    } else if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
    } else {
        // Check system preference if no saved preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            body.classList.add('dark-mode');
        }
    }
    
    // Toggle dark mode on button click
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            body.classList.toggle('dark-mode');
            
            // Save preference to localStorage
            const isDarkMode = body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
            
            // Announce change for accessibility
            const mode = isDarkMode ? 'Dark' : 'Light';
            this.setAttribute('aria-label', `Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`);
        });
    }
}

/**
 * =====================================================
 * Mobile Menu Toggle
 * Purpose: Handles responsive mobile navigation
 * =====================================================
 */
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            this.classList.toggle('active');
            
            // Update aria-expanded attribute for accessibility
            const isExpanded = mainNav.classList.contains('active');
            this.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close menu when clicking on a nav link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                mainNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mainNav.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                mainNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }
}

/**
 * =====================================================
 * FUNCTION 2: Image Slider / Gallery
 * Purpose: Creates an automatic and manual image slideshow
 * Features: Auto-play, manual navigation, dot indicators
 * =====================================================
 */
function initImageSlider() {
    const sliderContainer = document.getElementById('heroSlider');
    
    if (!sliderContainer) return;
    
    const slides = sliderContainer.querySelectorAll('.slide');
    const dots = sliderContainer.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    
    let currentSlide = 0;
    let slideInterval;
    const autoPlayDelay = 5000; // 5 seconds between slides
    
    /**
     * Show specific slide by index
     * @param {number} index - Index of slide to show
     */
    function showSlide(index) {
        // Handle wraparound
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }
        
        // Update slides
        slides.forEach(function(slide, i) {
            slide.classList.remove('active');
            if (i === currentSlide) {
                slide.classList.add('active');
            }
        });
        
        // Update dots
        dots.forEach(function(dot, i) {
            dot.classList.remove('active');
            if (i === currentSlide) {
                dot.classList.add('active');
            }
        });
    }
    
    /**
     * Go to next slide
     */
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    /**
     * Go to previous slide
     */
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    /**
     * Start auto-play slideshow
     */
    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, autoPlayDelay);
    }
    
    /**
     * Stop auto-play slideshow
     */
    function stopAutoPlay() {
        clearInterval(slideInterval);
    }
    
    /**
     * Reset auto-play timer (called after manual navigation)
     */
    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }
    
    // Event listeners for navigation buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
            resetAutoPlay();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            resetAutoPlay();
        });
    }
    
    // Event listeners for dots
    dots.forEach(function(dot, index) {
        dot.addEventListener('click', function() {
            showSlide(index);
            resetAutoPlay();
        });
    });
    
    // Pause auto-play on hover
    sliderContainer.addEventListener('mouseenter', stopAutoPlay);
    sliderContainer.addEventListener('mouseleave', startAutoPlay);
    
    // Keyboard navigation
    document.addEventListener('keydown', function(event) {
        // Only respond if slider is in viewport
        const rect = sliderContainer.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            if (event.key === 'ArrowLeft') {
                prevSlide();
                resetAutoPlay();
            } else if (event.key === 'ArrowRight') {
                nextSlide();
                resetAutoPlay();
            }
        }
    });
    
    // Start auto-play
    startAutoPlay();
}

/**
 * =====================================================
 * FUNCTION 3: Catering Price Calculator
 * Purpose: Calculates estimated catering costs based on user input
 * Features: Real-time calculation, formatted currency output
 * =====================================================
 */
function initCateringCalculator() {
    const calculator = document.getElementById('cateringCalculator');
    
    if (!calculator) return;
    
    const guestCountInput = document.getElementById('guestCount');
    const mealTypeSelect = document.getElementById('mealType');
    const sidesCountSelect = document.getElementById('sidesCount');
    const dessertSelect = document.getElementById('dessert');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('calcResult');
    
    /**
     * Calculate the total catering estimate
     * @returns {object} Object containing itemized costs and total
     */
    function calculateEstimate() {
        // Get input values
        const guests = parseInt(guestCountInput.value) || 0;
        const mealPrice = parseFloat(mealTypeSelect.value) || 0;
        const sidesPrice = parseFloat(sidesCountSelect.value) || 0;
        const dessertPrice = parseFloat(dessertSelect.value) || 0;
        
        // Calculate costs
        const mealCost = guests * mealPrice;
        const sidesCost = guests * sidesPrice;
        const dessertCost = guests * dessertPrice;
        const subtotal = mealCost + sidesCost + dessertCost;
        
        // Add service fee (10%) for orders over 50 guests
        let serviceFee = 0;
        if (guests >= 50) {
            serviceFee = subtotal * 0.10;
        }
        
        const total = subtotal + serviceFee;
        
        return {
            guests: guests,
            mealCost: mealCost,
            sidesCost: sidesCost,
            dessertCost: dessertCost,
            subtotal: subtotal,
            serviceFee: serviceFee,
            total: total
        };
    }
    
    /**
     * Format number as currency
     * @param {number} amount - Amount to format
     * @returns {string} Formatted currency string
     */
    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }
    
    /**
     * Display calculation results
     */
    function displayResults() {
        const estimate = calculateEstimate();
        
        // Calculate per person cost
        const perPerson = estimate.guests > 0 ? estimate.total / estimate.guests : 0;
        
        // Validate input
        if (estimate.guests < 1) {
            resultDiv.innerHTML = `
                <span class="result-label">Error</span>
                <p class="result-amount"><strong style="color: #dc3545;">Invalid</strong></p>
                <span class="result-note">Please enter at least 1 guest</span>
            `;
            return;
        }
        
        if (estimate.guests < 25) {
            resultDiv.innerHTML = `
                <span class="result-label">Estimated Total</span>
                <p class="result-amount"><strong>${formatCurrency(estimate.total)}</strong></p>
                <span class="result-note">Per person: ${formatCurrency(perPerson)}</span>
                <p style="margin-top: 10px; font-size: 0.85em; color: var(--text-secondary);">
                    <strong>Note:</strong> Minimum 25 guests for catering. Consider takeout for smaller orders.
                </p>
            `;
            return;
        }
        
        // Build results HTML for valid orders
        let serviceFeeNote = '';
        if (estimate.serviceFee > 0) {
            serviceFeeNote = `<br><small>(Includes 10% service fee for 50+ guests)</small>`;
        }
        
        resultDiv.innerHTML = `
            <span class="result-label">Estimated Total</span>
            <p class="result-amount"><strong>${formatCurrency(estimate.total)}</strong></p>
            <span class="result-note">Per person: ${formatCurrency(perPerson)} • ${estimate.guests} guests${serviceFeeNote}</span>
        `;
    }
    
    // Add event listener to calculate button
    if (calculateBtn) {
        calculateBtn.addEventListener('click', displayResults);
    }
    
    // Also calculate on Enter key in guest count input
    if (guestCountInput) {
        guestCountInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                displayResults();
            }
        });
    }
    
    // Real-time calculation on input change (optional)
    const inputs = [guestCountInput, mealTypeSelect, sidesCountSelect, dessertSelect];
    inputs.forEach(function(input) {
        if (input) {
            input.addEventListener('change', displayResults);
        }
    });
}

/**
 * =====================================================
 * FUNCTION 4: Contact Form Validation
 * Purpose: Validates contact form inputs before submission
 * Features: Real-time validation, error messages, success feedback
 * =====================================================
 */
function initContactFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    // Form field elements
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const subjectSelect = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('formStatus');
    
    /**
     * Validate email format using regex
     * @param {string} email - Email to validate
     * @returns {boolean} True if valid email format
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    /**
     * Validate phone number format (optional field, but validate if provided)
     * @param {string} phone - Phone number to validate
     * @returns {boolean} True if valid or empty
     */
    function isValidPhone(phone) {
        if (!phone || phone.trim() === '') return true; // Optional field
        const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
        return phoneRegex.test(phone);
    }
    
    /**
     * Show error message for a field
     * @param {HTMLElement} input - Input element
     * @param {string} message - Error message to display
     */
    function showError(input, message) {
        input.classList.add('error');
        const errorSpan = document.getElementById(input.id + 'Error');
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }
    
    /**
     * Clear error message for a field
     * @param {HTMLElement} input - Input element
     */
    function clearError(input) {
        input.classList.remove('error');
        const errorSpan = document.getElementById(input.id + 'Error');
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    }
    
    /**
     * Validate individual field
     * @param {HTMLElement} input - Input element to validate
     * @returns {boolean} True if valid
     */
    function validateField(input) {
        const value = input.value.trim();
        
        switch (input.id) {
            case 'fullName':
                if (!value) {
                    showError(input, 'Please enter your full name.');
                    return false;
                }
                if (value.length < 2) {
                    showError(input, 'Name must be at least 2 characters.');
                    return false;
                }
                clearError(input);
                return true;
                
            case 'email':
                if (!value) {
                    showError(input, 'Please enter your email address.');
                    return false;
                }
                if (!isValidEmail(value)) {
                    showError(input, 'Please enter a valid email address.');
                    return false;
                }
                clearError(input);
                return true;
                
            case 'phone':
                if (value && !isValidPhone(value)) {
                    showError(input, 'Please enter a valid phone number.');
                    return false;
                }
                clearError(input);
                return true;
                
            case 'subject':
                if (!value) {
                    showError(input, 'Please select a subject.');
                    return false;
                }
                clearError(input);
                return true;
                
            case 'message':
                if (!value) {
                    showError(input, 'Please enter your message.');
                    return false;
                }
                if (value.length < 10) {
                    showError(input, 'Message must be at least 10 characters.');
                    return false;
                }
                clearError(input);
                return true;
                
            default:
                return true;
        }
    }
    
    /**
     * Validate entire form
     * @returns {boolean} True if all fields are valid
     */
    function validateForm() {
        let isValid = true;
        
        // Validate each required field
        const fieldsToValidate = [fullNameInput, emailInput, phoneInput, subjectSelect, messageInput];
        
        fieldsToValidate.forEach(function(field) {
            if (field && !validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    /**
     * Display form submission status
     * @param {string} type - 'success' or 'error'
     * @param {string} message - Message to display
     */
    function showFormStatus(type, message) {
        formStatus.className = 'form-status ' + type;
        formStatus.textContent = message;
        formStatus.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(function() {
            formStatus.style.display = 'none';
        }, 5000);
    }
    
    // Real-time validation on blur
    const formFields = [fullNameInput, emailInput, phoneInput, subjectSelect, messageInput];
    formFields.forEach(function(field) {
        if (field) {
            field.addEventListener('blur', function() {
                validateField(this);
            });
            
            // Clear error on focus
            field.addEventListener('focus', function() {
                clearError(this);
            });
        }
    });
    
    // Form submission handler
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Validate form
        if (!validateForm()) {
            showFormStatus('error', 'Please correct the errors above and try again.');
            return;
        }
        
        // Simulate form submission (in real implementation, this would send data to server)
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate server response delay
        setTimeout(function() {
            // Success message
            showFormStatus('success', 'Thank you for your message! We\'ll get back to you soon.');
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Clear any remaining errors
            formFields.forEach(function(field) {
                if (field) clearError(field);
            });
        }, 1500);
    });
}

/**
 * =====================================================
 * Services Page Tabs
 * Purpose: Handles tab navigation on services page
 * =====================================================
 */
function initServicesTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length === 0) return;
    
    tabButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            tabContents.forEach(function(content) {
                content.classList.remove('active');
            });
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            // Smooth scroll to tab content on mobile
            if (window.innerWidth < 768) {
                targetContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/**
 * =====================================================
 * Utility Functions
 * =====================================================
 */

/**
 * Smooth scroll to element
 * @param {string} selector - CSS selector for target element
 */
function smoothScrollTo(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Debounce function to limit how often a function is called
 * @param {Function} func - Function to debounce
 * @param {number} wait - Milliseconds to wait
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = function() {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} True if element is visible in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * =====================================================
 * FUNCTION 8: FAQ Accordion
 * Purpose: Toggle FAQ answers on click
 * =====================================================
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                // Close other open items (optional - for single open behavior)
                const isActive = item.classList.contains('active');
                
                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                } else {
                    item.classList.add('active');
                }
            });
        }
    });
}

/**
 * =====================================================
 * FUNCTION 8: Scroll to Top Button
 * Purpose: Shows a button when user scrolls down
 * Allows quick navigation back to the top of the page
 * =====================================================
 */
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (!scrollToTopBtn) return;
    
    // Show/hide button based on scroll position
    function toggleScrollButton() {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }
    
    // Smooth scroll to top
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Listen for scroll events
    window.addEventListener('scroll', toggleScrollButton, { passive: true });
    
    // Handle click event
    scrollToTopBtn.addEventListener('click', scrollToTop);
    
    // Check initial scroll position
    toggleScrollButton();
}

/**
 * =====================================================
 * FUNCTION 9: Float-In Animations on Scroll
 * Purpose: Animates elements when they enter the viewport
 * Creates a smooth reveal effect for headings and paragraphs
 * =====================================================
 */
function initFloatInAnimations() {
    // Select all elements with float-in classes
    const floatElements = document.querySelectorAll('.float-in, .float-in-left, .float-in-right, .float-in-scale');
    
    if (floatElements.length === 0) return;
    
    // Create Intersection Observer
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px 0px -50px 0px', // trigger slightly before element is fully visible
        threshold: 0.1 // 10% of element must be visible
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally stop observing after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all float-in elements
    floatElements.forEach(element => {
        observer.observe(element);
    });
    
    // Also check elements already in viewport on page load
    floatElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            element.classList.add('visible');
        }
    });
}

// Log initialization confirmation
console.log('Old Greenbrier Restaurant website scripts loaded successfully.');
