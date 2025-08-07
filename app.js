// Enhanced Creative Portfolio JavaScript - FULLY FIXED VERSION
document.addEventListener('DOMContentLoaded', function() {
    // Initialize application
    initializeApp();
});

// Application state
const appState = {
    currentPage: 1,
    isTransitioning: false,
    mouseX: 0,
    mouseY: 0,
    cursorTrail: [],
    isLoaded: false,
    skillsAnimated: false,
    timelineAnimated: false,
    projectsAnimated: false
};

function initializeApp() {
    showLoadingScreen();
    setupCustomCursor();
    setupCursorTrail();
    setupPageNavigation();
    setupMagneticEffects();
    setupScrollAnimations();
    setupBackToTop();
    setupContactForm();
    setupInteractiveZones();
    setupTerminalEasterEgg();
    setupEnhancedHoverEffects();
    
    // Start loading sequence
    setTimeout(() => {
        hideLoadingScreen();
        startHeroAnimations();
    }, 2000);
}

// Loading Screen
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.remove('hidden');
    }
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        appState.isLoaded = true;
        setTimeout(() => {
            if (loadingScreen && loadingScreen.parentNode) {
                loadingScreen.parentNode.removeChild(loadingScreen);
            }
        }, 800);
    }
}

// Custom Cursor System
function setupCustomCursor() {
    if (window.innerWidth <= 768) return; // Disable on mobile
    
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    
    if (!cursor || !cursorDot || !cursorRing) return;
    
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        appState.mouseX = mouseX;
        appState.mouseY = mouseY;
    });
    
    function animateCursor() {
        // Dot follows cursor immediately
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        
        // Ring follows with slight delay
        ringX += (mouseX - ringX) * 0.1;
        ringY += (mouseY - ringY) * 0.1;
        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Cursor interactions
    const interactiveElements = document.querySelectorAll('.magnetic, .btn, .nav-link, .social-icon, .project-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorRing.classList.add('expand');
            cursorDot.style.transform += ' scale(1.5)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursorRing.classList.remove('expand');
            cursorDot.style.transform = cursorDot.style.transform.replace(' scale(1.5)', '');
        });
    });
}

// Cursor Trail Effect
function setupCursorTrail() {
    if (window.innerWidth <= 768) return; // Disable on mobile
    
    const trailContainer = document.querySelector('.cursor-trail');
    if (!trailContainer) return;
    
    let trailElements = [];
    const maxTrail = 12;
    
    document.addEventListener('mousemove', (e) => {
        createTrailDot(e.clientX, e.clientY);
    });
    
    function createTrailDot(x, y) {
        if (trailElements.length >= maxTrail) {
            const oldest = trailElements.shift();
            if (oldest && oldest.parentNode) {
                oldest.parentNode.removeChild(oldest);
            }
        }
        
        const dot = document.createElement('div');
        dot.className = 'trail-dot';
        dot.style.left = x + 'px';
        dot.style.top = y + 'px';
        
        trailContainer.appendChild(dot);
        trailElements.push(dot);
        
        setTimeout(() => {
            if (dot && dot.parentNode) {
                dot.parentNode.removeChild(dot);
                const index = trailElements.indexOf(dot);
                if (index > -1) {
                    trailElements.splice(index, 1);
                }
            }
        }, 1000);
    }
}

// Enhanced Hero Animations (No Black Glitch Effects)
function startHeroAnimations() {
    setTimeout(() => animateNameLetters(), 500);
    setTimeout(() => startTypewriterEffect(), 2000);
    setTimeout(() => startMorphingText(), 3000);
    setTimeout(() => animateFloatingElements(), 1000);
}

function animateNameLetters() {
    const letters = document.querySelectorAll('.letter');
    letters.forEach((letter, index) => {
        setTimeout(() => {
            letter.style.opacity = '1';
            letter.style.transform = 'translateY(0) rotateX(0deg)';
            
            // Add subtle bounce effect
            setTimeout(() => {
                letter.style.transform = 'translateY(-5px) rotateX(0deg)';
                setTimeout(() => {
                    letter.style.transform = 'translateY(0) rotateX(0deg)';
                }, 200);
            }, 200);
        }, index * 100);
    });
}

function startTypewriterEffect() {
    const textElement = document.querySelector('.typewriter-text');
    const cursor = document.querySelector('.typewriter-cursor');
    
    if (!textElement) return;
    
    const fullText = "Passionate developer crafting exceptional digital experiences through innovative code and creative solutions. Specializing in modern web technologies and scalable applications.";
    let charIndex = 0;
    let currentText = '';
    
    function typeCharacter() {
        if (charIndex < fullText.length) {
            currentText += fullText.charAt(charIndex);
            textElement.innerHTML = currentText + (cursor ? cursor.outerHTML : '');
            charIndex++;
            
            // Variable typing speed for more natural effect
            const delay = fullText.charAt(charIndex) === ' ' ? 100 : 30;
            setTimeout(typeCharacter, delay);
        }
    }
    
    typeCharacter();
}

function startMorphingText() {
    const morphingElement = document.querySelector('.morphing-text');
    if (!morphingElement) return;
    
    const texts = ["Full Stack Developer", "Creative Developer", "Software Engineer", "Digital Innovator", "Tech Enthusiast", "Problem Solver"];
    let currentIndex = 0;
    
    function morphText() {
        morphingElement.style.opacity = '0';
        morphingElement.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % texts.length;
            morphingElement.textContent = texts[currentIndex];
            morphingElement.style.opacity = '1';
            morphingElement.style.transform = 'translateY(0)';
        }, 300);
        
        setTimeout(morphText, 3000);
    }
    
    setTimeout(morphText, 3000);
}

function animateFloatingElements() {
    const shapes = document.querySelectorAll('.shape');
    const particles = document.querySelectorAll('.particle');
    const codeSnippets = document.querySelectorAll('.code-snippet');
    
    shapes.forEach((shape, index) => {
        shape.style.animationDelay = (index * 2) + 's';
    });
    
    particles.forEach((particle, index) => {
        particle.style.animationDelay = (index * 0.5) + 's';
    });
    
    codeSnippets.forEach((snippet, index) => {
        snippet.style.animationDelay = (index * 1.5) + 's';
    });
}

// FIXED Page Navigation System
function setupPageNavigation() {
    // Navigation functions - made global for onclick handlers
    window.navigateToPage1 = function() {
        console.log('Navigating to page 1');
        if (appState.isTransitioning || appState.currentPage === 1) return;
        
        appState.isTransitioning = true;
        
        const page1 = document.getElementById('page1');
        const page2 = document.getElementById('page2');
        
        if (page1 && page2) {
            // Hide page 2
            page2.style.transition = 'all 0.8s ease-out';
            page2.style.opacity = '0';
            page2.style.transform = 'translateX(-100%)';
            
            setTimeout(() => {
                page2.classList.remove('active');
                page2.style.position = 'absolute';
                page2.style.pointerEvents = 'none';
                
                // Show page 1
                page1.classList.add('active');
                page1.style.position = 'relative';
                page1.style.pointerEvents = 'all';
                page1.style.opacity = '1';
                page1.style.transform = 'translateX(0)';
                
                appState.currentPage = 1;
                appState.isTransitioning = false;
                
                window.scrollTo({ top: 0, behavior: 'smooth' });
                
                // Restart hero animations
                setTimeout(() => {
                    startHeroAnimations();
                }, 300);
            }, 800);
        }
    };
    
    window.navigateToPage2 = function() {
        console.log('Navigating to page 2');
        if (appState.isTransitioning || appState.currentPage === 2) return;
        
        appState.isTransitioning = true;
        
        const page1 = document.getElementById('page1');
        const page2 = document.getElementById('page2');
        
        if (page1 && page2) {
            // Hide page 1
            page1.style.transition = 'all 0.8s ease-out';
            page1.style.opacity = '0';
            page1.style.transform = 'translateX(-100%)';
            
            setTimeout(() => {
                page1.classList.remove('active');
                page1.style.position = 'absolute';
                page1.style.pointerEvents = 'none';
                
                // Show page 2
                page2.classList.add('active');
                page2.style.position = 'relative';
                page2.style.pointerEvents = 'all';
                page2.style.opacity = '1';
                page2.style.transform = 'translateX(0)';
                
                appState.currentPage = 2;
                appState.isTransitioning = false;
                
                window.scrollTo({ top: 0, behavior: 'smooth' });
                
                // Trigger page 2 animations
                setTimeout(() => {
                    animateSkillsSection();
                    animateTimelineSection();
                    animateExperienceSection();
                    animateProjectsSection();
                    animatePublicationsSection();
                }, 300);
            }, 800);
        }
    };
    
    window.scrollToSection = function(sectionId) {
        console.log('Scrolling to section:', sectionId);
        const currentPage = document.querySelector('.page.active');
        if (!currentPage || currentPage.id === 'page1') {
            window.navigateToPage2();
            setTimeout(() => {
                const section = document.getElementById(sectionId);
                if (section) {
                    section.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 1000);
        } else {
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    };
    
    // Add click event listeners to navigation elements
    document.addEventListener('click', function(e) {
        // Handle CTA button clicks
        if (e.target.closest('.cta-button')) {
            e.preventDefault();
            window.navigateToPage2();
        }
        
        // Handle nav link clicks
        const navLink = e.target.closest('.nav-link');
        if (navLink) {
            e.preventDefault();
            const href = navLink.getAttribute('onclick');
            if (href && href.includes('navigateToPage2')) {
                window.navigateToPage2();
            } else if (href && href.includes('navigateToPage1')) {
                window.navigateToPage1();
            } else if (href && href.includes('scrollToSection')) {
                const match = href.match(/scrollToSection\('([^']+)'\)/);
                if (match) {
                    window.scrollToSection(match[1]);
                }
            }
        }
    });
}

// Magnetic Effects
function setupMagneticEffects() {
    if (window.innerWidth <= 768) return; // Disable on mobile
    
    const magneticElements = document.querySelectorAll('.magnetic');
    
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const distance = Math.sqrt(x * x + y * y);
            const maxDistance = 50;
            
            if (distance < maxDistance) {
                const strength = (maxDistance - distance) / maxDistance;
                const moveX = x * strength * 0.3;
                const moveY = y * strength * 0.3;
                
                element.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0, 0)';
        });
    });
}

// Interactive Zones
function setupInteractiveZones() {
    const zones = document.querySelectorAll('.zone');
    
    zones.forEach((zone, index) => {
        zone.addEventListener('click', (e) => {
            const effect = zone.getAttribute('data-effect');
            createInteractiveEffect(e.clientX, e.clientY, effect);
        });
    });
}

function createInteractiveEffect(x, y, effect) {
    switch (effect) {
        case 'burst':
            createBurstEffect(x, y);
            break;
        case 'ripple':
            createRippleEffect(x, y);
            break;
        case 'spark':
            createSparkEffect(x, y);
            break;
    }
}

function createBurstEffect(x, y) {
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'burst-particle';
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'var(--color-primary)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        const angle = (i / 12) * Math.PI * 2;
        const velocity = 100 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.style.animation = `burstParticle 1s ease-out forwards`;
        particle.style.setProperty('--vx', vx + 'px');
        particle.style.setProperty('--vy', vy + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
    
    // Add burst animation styles if not exists
    if (!document.querySelector('#burst-styles')) {
        const burstStyles = `
            @keyframes burstParticle {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--vx), var(--vy)) scale(0);
                    opacity: 0;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.id = 'burst-styles';
        styleSheet.textContent = burstStyles;
        document.head.appendChild(styleSheet);
    }
}

function createRippleEffect(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    ripple.style.position = 'fixed';
    ripple.style.left = (x - 25) + 'px';
    ripple.style.top = (y - 25) + 'px';
    ripple.style.width = '50px';
    ripple.style.height = '50px';
    ripple.style.border = '2px solid var(--color-primary)';
    ripple.style.borderRadius = '50%';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '9999';
    ripple.style.animation = 'rippleExpand 1s ease-out forwards';
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 1000);
    
    // Add ripple animation styles if not exists
    if (!document.querySelector('#ripple-styles')) {
        const rippleStyles = `
            @keyframes rippleExpand {
                0% {
                    transform: scale(0);
                    opacity: 1;
                }
                100% {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.id = 'ripple-styles';
        styleSheet.textContent = rippleStyles;
        document.head.appendChild(styleSheet);
    }
}

function createSparkEffect(x, y) {
    for (let i = 0; i < 8; i++) {
        const spark = document.createElement('div');
        spark.className = 'spark-particle';
        spark.style.position = 'fixed';
        spark.style.left = x + 'px';
        spark.style.top = y + 'px';
        spark.style.width = '2px';
        spark.style.height = '10px';
        spark.style.background = 'linear-gradient(to bottom, var(--color-primary), transparent)';
        spark.style.pointerEvents = 'none';
        spark.style.zIndex = '9999';
        spark.style.transformOrigin = 'center bottom';
        
        const angle = (i / 8) * Math.PI * 2;
        const distance = 30 + Math.random() * 20;
        spark.style.transform = `rotate(${angle}rad) translateY(-${distance}px)`;
        spark.style.animation = 'sparkFade 0.8s ease-out forwards';
        
        document.body.appendChild(spark);
        
        setTimeout(() => {
            if (spark.parentNode) {
                spark.parentNode.removeChild(spark);
            }
        }, 800);
    }
    
    // Add spark animation styles if not exists
    if (!document.querySelector('#spark-styles')) {
        const sparkStyles = `
            @keyframes sparkFade {
                0% {
                    opacity: 1;
                    transform-origin: center bottom;
                }
                100% {
                    opacity: 0;
                    transform-origin: center bottom;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.id = 'spark-styles';
        styleSheet.textContent = sparkStyles;
        document.head.appendChild(styleSheet);
    }
}

// Terminal Easter Egg
function setupTerminalEasterEgg() {
    const terminal = document.getElementById('terminal');
    let showCount = 0;
    
    document.addEventListener('keydown', (e) => {
        // Ctrl+Enter to show terminal
        if (e.key === 'Enter' && e.ctrlKey) {
            showCount++;
            if (showCount >= 3) {
                if (terminal) {
                    terminal.classList.add('show');
                    typeTerminalCommands();
                }
            }
        }
    });
    
    // Also show on triple click of logo
    const logo = document.querySelector('.nav-logo');
    let clickCount = 0;
    
    if (logo) {
        logo.addEventListener('click', () => {
            clickCount++;
            setTimeout(() => {
                if (clickCount >= 3 && terminal) {
                    terminal.classList.add('show');
                    typeTerminalCommands();
                }
                clickCount = 0;
            }, 500);
        });
    }
    
    // Close terminal functionality
    const closeBtn = terminal?.querySelector('.btn-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            terminal.classList.remove('show');
        });
    }
}

function typeTerminalCommands() {
    const commands = [
        { command: 'ls -la', output: 'projects/  skills/  experience/  contact.txt' },
        { command: 'cat skills/frontend.txt', output: 'React, JavaScript, TypeScript, CSS3' },
        { command: 'whoami', output: 'Innovative Full Stack Developer' },
        { command: 'echo "Hello World"', output: 'Hello World' }
    ];
    
    let commandIndex = 0;
    const terminalBody = document.querySelector('.terminal-body');
    
    function typeNextCommand() {
        if (commandIndex < commands.length) {
            const cmd = commands[commandIndex];
            const line = document.createElement('div');
            line.className = 'terminal-line';
            line.innerHTML = `<span class="terminal-prompt">visitor@portfolio:~$ </span><span class="terminal-command">${cmd.command}</span>`;
            
            const output = document.createElement('div');
            output.className = 'terminal-output';
            output.textContent = cmd.output;
            
            terminalBody.appendChild(line);
            terminalBody.appendChild(output);
            
            commandIndex++;
            setTimeout(typeNextCommand, 2000);
        }
    }
    
    setTimeout(typeNextCommand, 1000);
}

// Enhanced Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                if (element.classList.contains('reveal-text')) {
                    element.classList.add('revealed');
                } else if (element.classList.contains('slide-in-left')) {
                    element.classList.add('revealed');
                } else if (element.classList.contains('slide-in-right')) {
                    element.classList.add('revealed');
                } else if (element.classList.contains('skill-animate')) {
                    element.classList.add('revealed');
                    // Trigger skill bar animations
                    animateSkillBars(element);
                } else {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll(
        '.skill-category, .timeline-item, .experience-card, .project-card, .publication-item, .contact-form, .reveal-text, .slide-in-left, .slide-in-right, .skill-animate'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Enhanced Page 2 Animations
function animateSkillsSection() {
    if (appState.skillsAnimated) return;
    appState.skillsAnimated = true;
    
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach((category, index) => {
        setTimeout(() => {
            category.classList.add('revealed');
            animateSkillBars(category);
        }, index * 200);
    });
}

function animateSkillBars(category) {
    const skillBars = category.querySelectorAll('.skill-progress');
    skillBars.forEach((bar, index) => {
        const progress = bar.getAttribute('data-progress');
        setTimeout(() => {
            bar.style.width = progress + '%';
        }, index * 300);
    });
}

function animateTimelineSection() {
    if (appState.timelineAnimated) return;
    appState.timelineAnimated = true;
    
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('revealed');
        }, index * 400);
    });
}

function animateExperienceSection() {
    const experienceCards = document.querySelectorAll('.experience-card');
    experienceCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

function animateProjectsSection() {
    if (appState.projectsAnimated) return;
    appState.projectsAnimated = true;
    
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

function animatePublicationsSection() {
    const publicationItems = document.querySelectorAll('.publication-item');
    publicationItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Back to top button
function setupBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.remove('hidden');
            } else {
                backToTopButton.classList.add('hidden');
            }
        });
        
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Enhanced Contact Form
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Setup floating labels
        const formControls = contactForm.querySelectorAll('.form-control');
        formControls.forEach(control => {
            control.addEventListener('input', function() {
                if (this.value.trim() !== '') {
                    this.setAttribute('data-filled', 'true');
                } else {
                    this.removeAttribute('data-filled');
                }
            });
            
            control.addEventListener('focus', function() {
                this.setAttribute('data-focused', 'true');
            });
            
            control.addEventListener('blur', function() {
                this.removeAttribute('data-focused');
            });
        });
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            if (!name || !email || !message) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            const submitButton = contactForm.querySelector('.contact-submit');
            const originalText = submitButton.querySelector('.btn-text').textContent;
            
            submitButton.querySelector('.btn-text').textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Create send animation
            const ripple = submitButton.querySelector('.btn-ripple');
            if (ripple) {
                ripple.style.width = '300px';
                ripple.style.height = '300px';
            }
            
            setTimeout(() => {
                const subject = encodeURIComponent('Portfolio Contact Form');
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
                const mailtoLink = `mailto:mohith.gk@email.com?subject=${subject}&body=${body}`;
                
                window.open(mailtoLink);
                
                contactForm.reset();
                
                // Reset form controls
                formControls.forEach(control => {
                    control.removeAttribute('data-filled');
                    control.removeAttribute('data-focused');
                });
                
                submitButton.querySelector('.btn-text').textContent = originalText;
                submitButton.disabled = false;
                if (ripple) {
                    ripple.style.width = '0';
                    ripple.style.height = '0';
                }
                
                showNotification('Thank you! Your message has been prepared in your email client.', 'success');
            }, 1500);
        });
    }
}

// Enhanced Hover Effects
function setupEnhancedHoverEffects() {
    // Tech tags enhanced animation
    const techTags = document.querySelectorAll('.tech-tag');
    techTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) translateY(-2px)';
            this.style.boxShadow = '0 5px 15px rgba(33, 128, 141, 0.3)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Project cards enhanced animation
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const techTags = this.querySelectorAll('.tech-tag');
            const glow = this.querySelector('.project-glow');
            
            techTags.forEach(tag => {
                tag.style.background = 'var(--color-primary)';
                tag.style.color = 'var(--color-btn-primary-text)';
                tag.style.transform = 'scale(1.05)';
            });
            
            if (glow) {
                glow.style.opacity = '0.2';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const techTags = this.querySelectorAll('.tech-tag');
            const glow = this.querySelector('.project-glow');
            
            techTags.forEach(tag => {
                tag.style.background = 'var(--color-bg-5)';
                tag.style.color = 'var(--color-text)';
                tag.style.transform = 'scale(1)';
            });
            
            if (glow) {
                glow.style.opacity = '0';
            }
        });
    });
    
    // Enhanced button ripple effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = this.querySelector('.btn-ripple');
            if (ripple) {
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                
                ripple.style.width = size + 'px';
                ripple.style.height = size + 'px';
                
                setTimeout(() => {
                    ripple.style.width = '0';
                    ripple.style.height = '0';
                }, 600);
            }
        });
    });
    
    // Enhanced project link hover effects
    const projectLinks = document.querySelectorAll('.project-link');
    projectLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.textShadow = '0 0 10px var(--color-primary)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.textShadow = 'none';
        });
    });
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    if (!document.querySelector('#notification-styles')) {
        const notificationStyles = `
            .notification {
                position: fixed;
                top: 80px;
                right: 20px;
                background: var(--color-surface);
                border: 1px solid var(--color-border);
                border-radius: var(--radius-lg);
                padding: var(--space-16);
                box-shadow: var(--shadow-lg);
                z-index: 10000;
                max-width: 400px;
                animation: slideInRight 0.3s ease-out;
                font-size: var(--font-size-sm);
            }
            
            .notification--success {
                border-color: var(--color-success);
                background: rgba(33, 128, 141, 0.1);
            }
            
            .notification--error {
                border-color: var(--color-error);
                background: rgba(192, 21, 47, 0.1);
            }
            
            .notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: var(--space-12);
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 18px;
                cursor: pointer;
                color: var(--color-text-secondary);
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: var(--radius-full);
                transition: all var(--duration-fast) var(--ease-standard);
            }
            
            .notification-close:hover {
                background: var(--color-secondary);
                color: var(--color-text);
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = notificationStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 4000);
}

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Initialize performance optimizations
window.addEventListener('scroll', throttle(() => {
    // Handle scroll-based animations
}, 16)); // ~60fps

window.addEventListener('resize', debounce(() => {
    // Handle resize events
    if (window.innerWidth <= 768) {
        // Disable expensive effects on mobile
        const cursor = document.querySelector('.custom-cursor');
        const trail = document.querySelector('.cursor-trail');
        if (cursor) cursor.style.display = 'none';
        if (trail) trail.style.display = 'none';
    } else {
        // Re-enable effects on desktop
        const cursor = document.querySelector('.custom-cursor');
        const trail = document.querySelector('.cursor-trail');
        if (cursor) cursor.style.display = 'block';
        if (trail) trail.style.display = 'block';
    }
}, 250));

// Add CSS for form control states
const formStyles = `
    .floating-label .form-control[data-filled="true"] + .form-label,
    .floating-label .form-control[data-focused="true"] + .form-label {
        transform: translateY(-20px) scale(0.8);
        color: var(--color-primary);
    }
    
    .floating-label .form-control[data-focused="true"] ~ .input-line {
        width: 100%;
    }
`;

const formStyleSheet = document.createElement('style');
formStyleSheet.textContent = formStyles;
document.head.appendChild(formStyleSheet);