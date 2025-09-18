// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeAnimations();
    initializeForms();
    initializeInteractions();
});

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    // Mobile navigation toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on links
        navMenu.addEventListener('click', function(e) {
            if (e.target.classList.contains('nav-link')) {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
            }
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
            }
        });
    }
    
    // Header hide/show on scroll
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }
        
        lastScrollY = currentScrollY;
    }, { passive: true });
}

// Smooth scrolling for internal links
function initializeScrollEffects() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll reveal animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(element => {
        observer.observe(element);
    });
    
    // Initialize rotating destinations animation
    initializeRotatingDestinations();
}

// Rotating destinations in hero
function initializeRotatingDestinations() {
    const destinations = document.querySelectorAll('.destination-text');
    if (destinations.length === 0) return;
    
    let currentIndex = 0;
    
    function showNextDestination() {
        destinations.forEach((dest, index) => {
            dest.style.opacity = index === currentIndex ? '1' : '0';
            dest.style.transform = index === currentIndex ? 'translateY(0)' : 'translateY(20px)';
        });
        
        currentIndex = (currentIndex + 1) % destinations.length;
    }
    
    // Initial display
    showNextDestination();
    
    // Rotate every 2 seconds
    setInterval(showNextDestination, 2000);
}

// Form handling
function initializeForms() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmit();
        });
    }
}

// Contact form submission
function handleContactFormSubmit() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const country = document.getElementById('country').value;
    const message = document.getElementById('message').value;
    
    const subject = 'Website Inquiry — Oceanview Homes';
    const body = `Name: ${name}\nEmail: ${email}\nCountry: ${country || 'Not specified'}\n\nMessage:\n${message}`;
    
    const mailtoUrl = `mailto:contact@oceanviewhomes.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoUrl;
    
    // Show feedback to user
    showFormFeedback('Thank you for your message. Your email client should open with the pre-filled information.');
}

// Show form feedback
function showFormFeedback(message) {
    const feedback = document.createElement('div');
    feedback.className = 'form-feedback';
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-teal);
        color: white;
        padding: 1rem;
        border-radius: 0.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    feedback.textContent = message;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => feedback.remove(), 300);
    }, 4000);
}

// Consultation email function (called by onclick)
function openConsultationEmail() {
    const subject = 'Consultation Request — Oceanview Homes';
    const body = 'I would like to schedule a private consultation to discuss my luxury property requirements.\n\nPreferred times/dates:\n\nAdditional information:\n';
    
    const mailtoUrl = `mailto:contact@oceanviewhomes.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
}

// Schedule consultation function (called by onclick)
function scheduleConsultation() {
    const subject = 'Consultation Request — Oceanview Homes';
    const body = 'I would like to schedule a private consultation.\n\nPreferred times/dates:\n\nProperty interests:\n\nContact information:\n';
    
    const mailtoUrl = `mailto:contact@oceanviewhomes.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
}

// FAQ accordion functionality
function toggleFAQ(button) {
    const faqItem = button.closest('.faq-item');
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    
    // Close all other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            const otherButton = item.querySelector('.faq-question');
            otherButton.setAttribute('aria-expanded', 'false');
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    button.setAttribute('aria-expanded', !isExpanded);
    faqItem.classList.toggle('active');
}

// Download buyer checklist
function downloadChecklist() {
    const checklistContent = `OCEANVIEW HOMES - LUXURY PROPERTY BUYER CHECKLIST

1. INITIAL PREPARATION
□ Define property requirements and budget
□ Research target destinations
□ Understand local market conditions
□ Consider tax implications in home country
□ Arrange financing pre-approval if needed

2. LEGAL STRUCTURE PLANNING
□ Consult with tax advisor on optimal ownership structure
□ Consider incorporation or trust arrangements
□ Review double taxation treaties
□ Plan for inheritance and succession
□ Understand residency implications

3. PROPERTY SELECTION
□ Engage qualified local real estate professionals
□ Conduct comprehensive property inspections
□ Verify planning permissions and development rights
□ Research neighborhood and amenities
□ Analyze rental potential and market trends

4. DUE DILIGENCE
□ Title verification and ownership history
□ Environmental and structural surveys
□ Review of all legal restrictions
□ Check for outstanding debts or liens
□ Verify utility connections and services

5. FINANCIAL ARRANGEMENTS
□ Finalize funding and currency exchange
□ Arrange international money transfers
□ Consider currency hedging for large purchases
□ Prepare for closing costs and fees
□ Set up local banking relationships

6. LEGAL DOCUMENTATION
□ Review purchase agreement thoroughly
□ Understand local contract law implications
□ Arrange for qualified legal representation
□ Verify all permits and documentation
□ Plan for power of attorney if needed

7. CLOSING PROCESS
□ Final property inspection
□ Review all closing documents
□ Arrange for property insurance
□ Complete fund transfers securely
□ Obtain all keys and documentation

8. POST-PURCHASE SETUP
□ Arrange property management services
□ Set up utilities and services
□ Register for local tax obligations
□ Arrange ongoing maintenance contracts
□ Update will and estate planning documents

9. ONGOING MANAGEMENT
□ Regular property inspections
□ Tax compliance and reporting
□ Insurance policy reviews
□ Maintenance scheduling
□ Rental management (if applicable)

10. EXIT STRATEGY PLANNING
□ Monitor market conditions
□ Plan for tax-efficient disposal
□ Consider succession planning
□ Regular valuation updates
□ Maintain detailed financial records

This checklist is for general guidance only and does not constitute legal or tax advice.
Consult with qualified professionals for your specific circumstances.

Contact: contact@oceanviewhomes.com
Website: Visit us for comprehensive guidance and support.`;

    const blob = new Blob([checklistContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'oceanview-buyer-checklist.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    
    showFormFeedback('Buyer checklist downloaded successfully!');
}

// Micro-interactions
function initializeInteractions() {
    // Card hover effects
    const cards = document.querySelectorAll('.feature-card, .pillar-card, .destination-card, .guidance-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-6px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // CTA button pulse effect
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(button => {
        let pulseInterval;
        
        const startPulse = () => {
            pulseInterval = setInterval(() => {
                button.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 150);
            }, 2000);
        };
        
        const stopPulse = () => {
            clearInterval(pulseInterval);
            button.style.transform = 'scale(1)';
        };
        
        // Start pulse when button comes into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(startPulse, 1000); // Delay initial pulse
                } else {
                    stopPulse();
                }
            });
        });
        
        observer.observe(button);
        
        // Stop pulse on interaction
        button.addEventListener('mouseenter', stopPulse);
        button.addEventListener('focus', stopPulse);
    });
}

// Keyboard accessibility for accordion
document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('faq-question')) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFAQ(e.target);
        }
    }
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Prevent FOUC (Flash of Unstyled Content)
document.documentElement.style.visibility = 'visible';