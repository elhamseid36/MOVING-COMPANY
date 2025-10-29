document.addEventListener('DOMContentLoaded', function() {
    
    // =========================================================
    // 1. Mobile Navigation Toggle & Smooth Scrolling
    // =========================================================
    const menuToggle = document.querySelector('.menu-toggle');
    // Using querySelector('.main-nav') because the HTML uses a class, not an ID.
    const mainNav = document.querySelector('#main-nav'); 

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });

        // Close menu and handle smooth scrolling for all internal anchor links
        const navLinks = mainNav.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Smooth Scroll logic
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
                
                // Close menu on click (for mobile view)
                if (window.innerWidth <= 900) { 
                    mainNav.classList.remove('active');
                }
            });
        });
    }

    // =========================================================
    // 2. Testimonial Slider Functionality (FIXED & FULLY FUNCTIONAL)
   const track = document.querySelector('.testimonial-track');
    // Check if the element exists on the page
    if (!track) return; 

    const cards = document.querySelectorAll('.testimonial-track .testimonial-card');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');
    const dotsContainer = document.querySelector('.slide-dots');
    const dots = document.querySelectorAll('.slide-dots .dot');

    let currentIndex = 0;
    const totalSlides = cards.length;

    /**
     * Updates the slider's position and the active dot.
     * This is the function that triggers the smooth CSS transition.
     */
    function updateSlider() {
        if (totalSlides === 0) return;
        
        // Calculate the percentage offset (e.g., 0%, -100%, -200%)
        const offset = -currentIndex * 100 / totalSlides; 
        
        // Apply the transform to the track. CSS takes over for smoothness.
        track.style.transform = `translateX(${offset}%)`;

        // Update active dot
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentIndex) {
                dot.classList.add('active');
            }
        });
    }

    // Event Listeners for Buttons
    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    });

    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    // Event Listeners for Dots
    dotsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('dot')) {
            const index = parseInt(e.target.dataset.index);
            currentIndex = index;
            updateSlider();
        }
    });

    // Initialize the slider position and dots
    updateSlider();

    // =========================================================
    // 3. Form Validation and Submission UX
    // =========================================================

    const quoteForm = document.getElementById('quote-form');

    if (quoteForm) {
        quoteForm.addEventListener('submit', function(event) {
            const emailInput = document.getElementById('email');
            const detailsInput = document.getElementById('details');
            
            let isValid = true;
            
            // Validation 1: Check for minimum content length in the details field
            if (detailsInput.value.trim().length < 15) {
                alert('Please provide more details about your move (minimum 15 characters).');
                detailsInput.focus();
                isValid = false;
            }
            
            // Validation 2: Basic email format check
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (isValid && !emailPattern.test(emailInput.value)) { 
                 alert('Please enter a valid email address.');
                 emailInput.focus();
                 isValid = false;
            }
            
            if (!isValid) {
                // Prevent form submission if client-side validation fails
                event.preventDefault(); 
            } else {
                // UX Improvement: Disable button and change text while submitting
                const submitButton = document.querySelector('.primary-button[type="submit"]');
                submitButton.textContent = 'Sending Request...';
                submitButton.disabled = true;
            }
        });
    }

    // =========================================================
    // 4. Reveal on Scroll (Intersection Observer)
    // =========================================================
    // You need to add the class .reveal-on-scroll to elements like .service-card 
    // and provide the corresponding CSS for this to work.
    
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };
    
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active'); // CSS class 'active' triggers the animation
                observer.unobserve(entry.target);
            }
        });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    revealElements.forEach(element => {
        observer.observe(element);
    });

    // =========================================================
    // 5. Update Current Year in Footer
    // =========================================================
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
    
});

