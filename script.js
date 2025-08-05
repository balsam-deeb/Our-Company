// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Quote button functionality
    const quoteBtn = document.querySelector('.quote-btn');
    if (quoteBtn) {
        quoteBtn.addEventListener('click', function() {
            // Scroll to contact form
            const contactSection = document.querySelector('.contact');
            if (contactSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = contactSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Hero section buttons
    const heroButtons = document.querySelectorAll('.hero-buttons button');
    heroButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent === 'OUR COMPANY') {
                // Scroll to about section
                const aboutSection = document.querySelector('.about');
                if (aboutSection) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = aboutSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            } else if (this.textContent === 'OUR SERVICES') {
                // Scroll to services section
                const servicesSection = document.querySelector('.industry');
                if (servicesSection) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = servicesSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Play button functionality
    const playButton = document.querySelector('.play-button');
    if (playButton) {
        playButton.addEventListener('click', function() {
            alert('Video player would open here in a real implementation.');
        });
    }

    // Form submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const service = this.querySelector('select').value;
            
            // Basic validation
            if (!name || !phone) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Simulate form submission
            alert(`Thank you for your request, ${name}! We'll contact you at ${phone} regarding ${service}.`);
            
            // Reset form
            this.reset();
        });
    }

    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const subscribeBtn = newsletterForm.querySelector('button');
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        if (subscribeBtn && emailInput) {
            subscribeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                
                const email = emailInput.value;
                if (!email || !email.includes('@')) {
                    alert('Please enter a valid email address.');
                    return;
                }
                
                alert(`Thank you for subscribing to our newsletter! We'll send updates to ${email}`);
                emailInput.value = '';
            });
        }
    }

    // Animate statistics on scroll
    const statsSection = document.querySelector('.statistics');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        });
        
        observer.observe(statsSection);
    }

    // Animate statistics numbers with enhanced effects
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-item h3');
        const statItems = document.querySelectorAll('.stat-item');
        
        statItems.forEach((item, index) => {
            // Add entrance animation
            setTimeout(() => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    item.style.transition = 'all 0.6s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 200);
            }, 500);
        });
        
        statNumbers.forEach((stat, index) => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 60;
            
            setTimeout(() => {
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                        
                        // Add completion effect
                        stat.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            stat.style.transform = 'scale(1)';
                        }, 200);
                    }
                    stat.textContent = Math.floor(current);
                }, 30);
            }, index * 300 + 800);
        });
    }

    // Add hover effects to cards
    const cards = document.querySelectorAll('.industry-card, .news-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });

    // Mobile menu toggle (for future implementation)
    function createMobileMenu() {
        const navbar = document.querySelector('.navbar .container');
        const navLinks = document.querySelector('.nav-links');
        
        // Create mobile menu button
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.style.display = 'none';
        
        // Add mobile menu button to navbar
        navbar.appendChild(mobileMenuBtn);
        
        // Mobile menu functionality
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('show');
        });
        
        // Show mobile menu button on small screens
        function checkScreenSize() {
            if (window.innerWidth <= 768) {
                mobileMenuBtn.style.display = 'block';
                navLinks.style.display = 'none';
            } else {
                mobileMenuBtn.style.display = 'none';
                navLinks.style.display = 'flex';
            }
        }
        
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
    }

    // Initialize mobile menu
    createMobileMenu();

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Scroll spy functionality
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.pageYOffset + navbar.offsetHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all links
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                
                // Add active class to corresponding link
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active');
                }
            }
        });
        
        // If we're at the top, make HOME active
        if (window.pageYOffset < 100) {
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            const homeLink = document.querySelector('.nav-links a[href="#home"]');
            if (homeLink) {
                homeLink.classList.add('active');
            }
        }
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // Scroll to top functionality
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #ffc107;
        color: #1a237e;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        z-index: 1000;
        font-size: 18px;
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hero content rotation
    const heroContent = {
        titles: [
            'WE HAVE POWER TO GROW YOUR<br><span class="highlight">BUSINESS</span>',
            'TRANSFORM YOUR COMPANY WITH<br><span class="highlight">EXPERT SOLUTIONS</span>',
            'DRIVE SUCCESS WITH OUR<br><span class="highlight">STRATEGIC APPROACH</span>',
            'ACCELERATE GROWTH WITH<br><span class="highlight">INNOVATIVE STRATEGIES</span>',
            'BUILD YOUR FUTURE WITH<br><span class="highlight">PROVEN METHODS</span>',
            'SCALE YOUR BUSINESS WITH<br><span class="highlight">SMART SOLUTIONS</span>'
        ],
        subtitles: [
            'Transform your business with our innovative solutions and expert consulting services. We help companies achieve sustainable growth and competitive advantage in today\'s dynamic market.',
            'Unlock your company\'s full potential with our comprehensive business solutions. From strategy development to process optimization, we deliver results that drive success.',
            'Navigate the complexities of modern business with confidence. Our experienced consultants provide tailored solutions that adapt to your unique challenges and goals.',
            'Stay ahead of the competition with cutting-edge business strategies. We combine industry expertise with innovative approaches to deliver exceptional results.',
            'Create lasting success with our proven methodologies. We partner with businesses to build sustainable growth models that withstand market challenges.',
            'Optimize every aspect of your business operations. Our holistic approach ensures maximum efficiency and profitability for your organization.'
        ],
        badges: [
            'Trusted by 2000+ Companies Worldwide',
            '30+ Years of Business Excellence',
            '500+ Successful Projects Completed',
            '98% Client Satisfaction Rate',
            'Global Business Solutions Provider',
            'Industry-Leading Consulting Services'
        ]
    };

    let currentIndex = 0;
    const heroTitle = document.querySelector('.hero-content h1');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroBadge = document.querySelector('.hero-badge span');

    function rotateHeroContent() {
        // Fade out
        if (heroTitle) heroTitle.style.opacity = '0';
        if (heroSubtitle) heroSubtitle.style.opacity = '0';
        if (heroBadge) heroBadge.style.opacity = '0';

        setTimeout(() => {
            // Update content
            if (heroTitle) heroTitle.innerHTML = heroContent.titles[currentIndex];
            if (heroSubtitle) heroSubtitle.textContent = heroContent.subtitles[currentIndex];
            if (heroBadge) heroBadge.textContent = heroContent.badges[currentIndex];

            // Fade in
            if (heroTitle) heroTitle.style.opacity = '1';
            if (heroSubtitle) heroSubtitle.style.opacity = '1';
            if (heroBadge) heroBadge.style.opacity = '1';

            // Move to next content
            currentIndex = (currentIndex + 1) % heroContent.titles.length;
        }, 500);
    }

    // Add transition styles for smooth content changes
    const heroElements = document.querySelectorAll('.hero-content h1, .hero-subtitle, .hero-badge span');
    heroElements.forEach(element => {
        element.style.transition = 'opacity 0.5s ease-in-out';
    });

    // Start content rotation
    if (heroTitle || heroSubtitle || heroBadge) {
        setInterval(rotateHeroContent, 4000); // Change content every 4 seconds
    }

    // Add CSS for mobile menu
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .nav-links.show {
                display: flex !important;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background-color: white;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                padding: 20px;
            }
            
            .mobile-menu-btn {
                background: none;
                border: none;
                font-size: 20px;
                color: #1a237e;
                cursor: pointer;
            }
        }
        
        .loaded {
            opacity: 1;
        }
        
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
    `;
    document.head.appendChild(style);
}); 