// ========================================
// PRETTY SOCIAL - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // Mobile Navigation Toggle
    // ========================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // ========================================
    // Navbar Scroll Effect
    // ========================================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // ========================================
    // Smooth Reveal on Scroll (Enhanced)
    // ========================================
    const revealElements = document.querySelectorAll(
        '.section-title, .section-title-dark, .section-title-light, ' +
        '.feature-headline, .feature-subheadline, .spotlight-name, ' +
        '.contact-title, .showcase-tagline'
    );
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        revealObserver.observe(el);
    });
    
    // ========================================
    // Accordion Functionality
    // ========================================
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        
        header.addEventListener('click', function() {
            // Close all other items
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // Scroll Animations (Intersection Observer)
    // ========================================
    const animateElements = document.querySelectorAll(
        '.service-card, .approach-step, .why-item, .package-item'
    );
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ========================================
    // Form Submission Handler - mailto
    // ========================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Build email content
            const recipient = 'info@prettysocialap.com';
            const subject = `New Inquiry from ${data.name || 'Website Visitor'} - ${data.service || 'General'}`;
            
            // Format the email body
            const body = `Hello Anne,

I'm reaching out through your website contact form.

--- CONTACT DETAILS ---
Name: ${data.name || 'Not provided'}
Email: ${data.email || 'Not provided'}
Business/Brand: ${data.business || 'Not provided'}

--- SERVICE INTEREST ---
${data.service || 'Not specified'}

--- MESSAGE ---
${data.message || 'No message provided'}

---
Looking forward to hearing from you!
${data.name || ''}`;

            // Create mailto link
            const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message after a brief delay
            setTimeout(() => {
                const successMessage = document.createElement('div');
                successMessage.innerHTML = `
                    <div style="
                        text-align: center;
                        padding: 40px;
                        background: linear-gradient(135deg, #FF1493, #FF69B4);
                        border-radius: 20px;
                        color: white;
                    ">
                        <h3 style="font-family: 'Fraunces', serif; font-size: 1.8rem; margin-bottom: 15px;">
                            Thank you, ${data.name || 'there'}! ✿
                        </h3>
                        <p style="font-size: 1.1rem; opacity: 0.9;">
                            Your email client should have opened with your message.
                            <br>Just hit send and I'll get back to you soon!
                        </p>
                        <button onclick="location.reload()" style="
                            margin-top: 20px;
                            padding: 12px 30px;
                            background: white;
                            color: #FF1493;
                            border: none;
                            border-radius: 50px;
                            font-weight: 600;
                            cursor: pointer;
                            font-family: 'DM Sans', sans-serif;
                        ">Send Another Message</button>
                    </div>
                `;
                
                // Replace form with success message
                contactForm.style.opacity = '0';
                contactForm.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    contactForm.innerHTML = successMessage.innerHTML;
                    contactForm.style.opacity = '1';
                    contactForm.style.transform = 'scale(1)';
                    contactForm.style.padding = '0';
                    contactForm.style.background = 'transparent';
                    contactForm.style.boxShadow = 'none';
                }, 300);
            }, 500);
        });
    }
    
    // ========================================
    // Newsletter Form Handler - mailto
    // ========================================
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const input = this.querySelector('input');
            const button = this.querySelector('button');
            const originalText = button.textContent;
            const email = input.value;
            
            // Create mailto for newsletter signup
            const recipient = 'info@prettysocialap.com';
            const subject = 'Newsletter Subscription Request';
            const body = `Hello Anne,

I would like to subscribe to the Pretty Social newsletter!

My email address: ${email}

Please add me to your mailing list for creative insights, tips, and updates.

Thank you!`;

            const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success state
            button.textContent = '✓ Opening Email...';
            button.style.background = '#2D2D2D';
            button.style.color = '#FFB6C1';
            input.value = '';
            
            // Reset after 3 seconds
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
                button.style.color = '';
            }, 3000);
        });
    }
    
    // ========================================
    // Parallax Effect for Hero
    // ========================================
    const hero = document.querySelector('.hero');
    const heroFlower = document.querySelector('.hero-flower');
    
    if (hero && heroFlower) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroHeight = hero.offsetHeight;
            
            if (scrolled < heroHeight) {
                const parallaxValue = scrolled * 0.3;
                heroFlower.style.transform = `translateY(${-parallaxValue}px) rotate(${scrolled * 0.05}deg)`;
            }
        });
    }
    
    // ========================================
    // Hover Effects for Service Cards
    // ========================================
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ========================================
    // Active Nav Link Highlighting
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');
    
    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavOnScroll);
    
    // ========================================
    // Add Flower Cursor Trail (Optional Fun Effect)
    // ========================================
    let flowerTrail = [];
    const maxFlowers = 5;
    
    document.addEventListener('mousemove', function(e) {
        // Only on hero section
        if (!hero.contains(e.target)) return;
        
        if (Math.random() > 0.95) { // Occasional flower
            const flower = document.createElement('span');
            flower.textContent = '✿';
            flower.style.cssText = `
                position: fixed;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                font-size: 1.5rem;
                color: rgba(255, 255, 255, 0.6);
                pointer-events: none;
                z-index: 1000;
                transition: all 1s ease-out;
            `;
            document.body.appendChild(flower);
            
            flowerTrail.push(flower);
            
            setTimeout(() => {
                flower.style.opacity = '0';
                flower.style.transform = 'translateY(-30px) rotate(180deg) scale(0.5)';
            }, 50);
            
            setTimeout(() => {
                flower.remove();
                flowerTrail = flowerTrail.filter(f => f !== flower);
            }, 1000);
            
            // Limit flowers
            if (flowerTrail.length > maxFlowers) {
                const oldFlower = flowerTrail.shift();
                oldFlower.remove();
            }
        }
    });
    
    // ========================================
    // Console Easter Egg
    // ========================================
    console.log('%c✿ Pretty Social ✿', 
        'font-size: 24px; color: #FF1493; font-family: serif; font-weight: bold;');
    console.log('%cDesigned with love by Anne Perera', 
        'font-size: 14px; color: #FF69B4;');
});

