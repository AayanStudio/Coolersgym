// ===================================
// COOLERS GYM - JAVASCRIPT
// ===================================

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');
const registrationForm = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');

// ===================================
// MOBILE MENU TOGGLE
// ===================================

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (menuToggle && navMenu) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const isNavbar = e.target.closest('.navbar-container');
    if (!isNavbar && menuToggle && navMenu) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===================================
// SMOOTH SCROLL TO SECTION
// ===================================

function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        // Close mobile menu
        if (menuToggle && navMenu) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }

        // Smooth scroll
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Focus on first form field if registration section
        if (id === 'register') {
            setTimeout(() => {
                const firstField = document.getElementById('fullName');
                if (firstField) firstField.focus();
            }, 500);
        }
    }
}

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

window.addEventListener('scroll', () => {
    if (!navbar) return;

    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===================================
// FAQ ACCORDION
// ===================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        item.classList.toggle('active');
    });
});

// ===================================
// FORM VALIDATION FUNCTIONS
// ===================================

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return phone.length >= 10 && re.test(phone);
}

// ===================================
// FORM SUBMISSION
// ===================================

if (registrationForm) {
    registrationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form values
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const membership = document.getElementById('membership').value;
        const message = document.getElementById('message').value.trim();

        // Validate all required fields
        if (!fullName) {
            alert('❌ Please enter your full name');
            return;
        }

        if (!email) {
            alert('❌ Please enter your email address');
            return;
        }

        if (!isValidEmail(email)) {
            alert('❌ Please enter a valid email address (e.g., yourname@example.com)');
            return;
        }

        if (!phone) {
            alert('❌ Please enter your phone number');
            return;
        }

        if (!isValidPhone(phone)) {
            alert('❌ Please enter a valid phone number (at least 10 digits)');
            return;
        }

        if (!membership) {
            alert('❌ Please select a membership plan');
            return;
        }

        // All validation passed - disable button and show loading
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';

        try {
            // Send to Formspree
            const response = await fetch('https://formspree.io/f/xnjkvbog', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    fullName: fullName,
                    email: email,
                    phone: phone,
                    address: address,
                    membership: membership,
                    message: message
                })
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const result = await response.json();
            console.log('✓ Form submitted successfully:', result);

            // Show success message
            showSuccessMessage(fullName, email);
            
            // Reset form
            registrationForm.reset();

        } catch (error) {
            console.error('❌ Form submission error:', error);
            alert('❌ Failed to submit form. Please check your internet connection and try again. Error: ' + error.message);
            
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Register Now';
        }
    });
}

// ===================================
// SUCCESS MESSAGE
// ===================================

function showSuccessMessage(name, email) {
    const form = document.querySelector('.registration-form');
    const successMsg = document.getElementById('successMessage');
    const successText = document.getElementById('successText');

    // Hide form
    form.style.display = 'none';

    // Show success
    successMsg.style.display = 'block';
    successText.innerHTML = `
        <strong>Welcome ${name}!</strong><br>
        We've received your registration at <strong>${email}</strong><br>
        Our team will contact you within 24 hours to confirm your membership.
    `;

    // Scroll to success message
    setTimeout(() => {
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
}

// ===================================
// BUTTON INTERACTIONS
// ===================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.classList.contains('btn-primary')) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        }
    });
});

// ===================================
// SCROLL ANIMATIONS
// ===================================

const revealElements = document.querySelectorAll(
    '.section-header, .service-card, .testimonial-card, ' +
    '.program-card, .faq-item, .about-text, .about-images'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
});

revealElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${(index % 5) * 0.1}s, transform 0.6s ease ${(index % 5) * 0.1}s`;
    revealObserver.observe(el);
});

// Add visible state
const style = document.createElement('style');
style.textContent = `
    .is-visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.6);
        animation: rippleAnimation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes rippleAnimation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// WHATSAPP BUTTON
// ===================================

const whatsappBtn = document.createElement('a');
whatsappBtn.href = 'https://wa.me/923060095926?text=Hi%20Coolers%20Gym!%20I%20want%20to%20join%20your%20gym';
whatsappBtn.target = '_blank';
whatsappBtn.className = 'whatsapp-button';
whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
whatsappBtn.setAttribute('aria-label', 'Chat on WhatsApp');
document.body.appendChild(whatsappBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        whatsappBtn.classList.add('visible');
    } else {
        whatsappBtn.classList.remove('visible');
    }
});

// WhatsApp button styles
const whatsappStyle = document.createElement('style');
whatsappStyle.textContent = `
    .whatsapp-button {
        position: fixed;
        bottom: 190px;
        right: 20px;
        width: 60px;
        height: 60px;
        background-color: #25D366;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        transition: all 0.3s ease;
        z-index: 998;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        opacity: 0;
        visibility: hidden;
        text-decoration: none;
    }

    .whatsapp-button.visible {
        opacity: 1;
        visibility: visible;
    }

    .whatsapp-button:hover {
        transform: scale(1.15);
        box-shadow: 0 8px 20px rgba(37, 211, 102, 0.3);
    }

    @media (max-width: 768px) {
        .whatsapp-button {
            width: 50px;
            height: 50px;
            font-size: 24px;
            bottom: 120px;
        }
    }
`;
document.head.appendChild(whatsappStyle);

// ===================================
// SCROLL TO TOP BUTTON
// ===================================

const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-to-top';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Scroll to top styles
const scrollTopStyle = document.createElement('style');
scrollTopStyle.textContent = `
    .scroll-to-top {
        position: fixed;
        bottom: 70px;
        right: 20px;
        width: 50px;
        height: 50px;
        background-color: #0dbd79;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        opacity: 0;
        visibility: hidden;
    }

    .scroll-to-top.visible {
        opacity: 1;
        visibility: visible;
    }

    .scroll-to-top:hover {
        background-color: #0a9c63;
        transform: scale(1.1);
    }
`;
document.head.appendChild(scrollTopStyle);

// ===================================
// LOG READY
// ===================================

console.log('%c🏋️ Coolers Gym Website Ready!', 'font-size: 16px; color: #0dbd79; font-weight: bold;');