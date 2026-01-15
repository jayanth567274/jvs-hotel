/* ==========================================
   HOTEL BOOKING WEBSITE - JAVASCRIPT
   All interactive functionality
   ========================================== */

// Wait for DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    
    /* ==========================================
       MOBILE NAVIGATION TOGGLE
       ========================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    /* ==========================================
       NAVBAR SCROLL EFFECT
       Adds shadow when scrolling
       ========================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    /* ==========================================
       SMOOTH SCROLLING FOR NAVIGATION LINKS
       ========================================== */
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    /* ==========================================
       ACTIVE NAVIGATION HIGHLIGHTING
       Highlights current section in nav
       ========================================== */
    function highlightNavigation() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    
    /* ==========================================
       BACK TO TOP BUTTON
       ========================================== */
    const backToTopButton = document.getElementById('backToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    /* ==========================================
       SCROLL ANIMATIONS
       Animate elements when they come into view
       ========================================== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.room-card, .dining-card, .event-type, .info-item');
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    /* ==========================================
       CONTACT FORM HANDLING
       Edit this section to connect to your backend
       ========================================== */
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.message) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (Replace with actual API call)
        setTimeout(function() {
            // Success notification
            showNotification('Thank you! Your message has been sent successfully.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            /* TO CONNECT TO YOUR BACKEND:
               Replace the setTimeout with actual fetch/AJAX call:
               
               fetch('your-api-endpoint.com/contact', {
                   method: 'POST',
                   headers: {
                       'Content-Type': 'application/json',
                   },
                   body: JSON.stringify(formData)
               })
               .then(response => response.json())
               .then(data => {
                   showNotification('Message sent successfully!', 'success');
                   contactForm.reset();
               })
               .catch(error => {
                   showNotification('Error sending message. Please try again.', 'error');
               })
               .finally(() => {
                   submitButton.textContent = originalText;
                   submitButton.disabled = false;
               });
            */
            
        }, 1500);
    });
    
    /* ==========================================
       NOTIFICATION SYSTEM
       Shows success/error messages
       ========================================== */
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#C9A063' : '#e74c3c'};
            color: white;
            padding: 20px 30px;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 400px;
            font-family: 'Lato', sans-serif;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 4 seconds
        setTimeout(function() {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(function() {
                notification.remove();
            }, 300);
        }, 4000);
    }
    
    // Add notification animations to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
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
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    /* ==========================================
       ROOM BOOKING BUTTONS
       Handle room booking clicks
       ========================================== */
    const bookingButtons = document.querySelectorAll('.room-card .btn');
    
    bookingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get room title
            const roomCard = this.closest('.room-card');
            const roomTitle = roomCard.querySelector('.room-title').textContent;
            
            // Show notification
            showNotification(`Redirecting to booking for ${roomTitle}...`, 'success');
            
            // Scroll to contact form after a delay
            setTimeout(function() {
                const contactSection = document.getElementById('contact');
                const navHeight = navbar.offsetHeight;
                window.scrollTo({
                    top: contactSection.offsetTop - navHeight,
                    behavior: 'smooth'
                });
                
                // Pre-fill the subject dropdown
                const subjectDropdown = document.getElementById('subject');
                subjectDropdown.value = 'room';
            }, 1000);
            
            /* TO ADD REAL BOOKING FUNCTIONALITY:
               Replace this with a redirect to your booking system:
               window.location.href = 'booking.html?room=' + encodeURIComponent(roomTitle);
            */
        });
    });
    
    /* ==========================================
       IMAGE LAZY LOADING (Optional)
       Uncomment if you add real images
       ========================================== */
    /*
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    */
    
    /* ==========================================
       PARALLAX EFFECT FOR HERO (Optional)
       Uncomment for parallax scrolling effect
       ========================================== */
    /*
    const hero = document.querySelector('.hero');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        const parallax = scrolled * 0.5;
        hero.style.transform = `translateY(${parallax}px)`;
    });
    */
    
    /* ==========================================
       COUNTER ANIMATION FOR STATISTICS
       Animates numbers in the about section
       ========================================== */
    function animateCounter(element, target, duration) {
        let current = 0;
        const increment = target / (duration / 16); // 60 FPS
        
        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 16);
    }
    
    // Observe about section for counter animation
    const aboutSection = document.querySelector('.about');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                
                const counters = entry.target.querySelectorAll('.feature-number');
                counters.forEach(counter => {
                    const text = counter.textContent;
                    const number = parseInt(text.replace('+', ''));
                    counter.textContent = '0';
                    animateCounter(counter, number, 2000);
                });
            }
        });
    }, { threshold: 0.5 });
    
    if (aboutSection) {
        counterObserver.observe(aboutSection);
    }
    
    console.log('Hotel Website Initialized Successfully! 🏨');
});
