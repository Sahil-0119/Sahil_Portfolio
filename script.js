document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if(cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 150, fill: "forwards" });
        });

        // Hover effect on interactive elements
        const interactables = document.querySelectorAll('a, button, .project-card, .hamburger');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorOutline.style.borderColor = 'var(--accent-secondary)';
                cursorDot.style.backgroundColor = 'var(--accent-secondary)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.borderColor = 'rgba(0, 240, 255, 0.5)';
                cursorDot.style.backgroundColor = 'var(--accent-color)';
            });
        });
    }

    // --- 2. Mobile Menu Toggle & Navigation ---
    const hamburger = document.querySelector('.hamburger');
    const sidebar = document.querySelector('.sidebar');
    const navLinksItems = document.querySelectorAll('.nav-link');

    if(hamburger && sidebar) {
        hamburger.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (sidebar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                if(window.innerWidth <= 992) {
                    sidebar.classList.remove('active');
                    hamburger.querySelector('i').classList.remove('fa-times');
                    hamburger.querySelector('i').classList.add('fa-bars');
                }
            });
        });
    }

    // Active Navigation Highlight on Scroll
    const sections = document.querySelectorAll('.section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('href') === `#${current}`) {
                li.classList.add('active');
            }
        });
    });

    // --- 3. Typing Effect for Sidebar Role ---
    const textRoles = [
        "Software Engineer",
        "Data Science Enthusiast",
        "Web Developer",
        "Problem Solver"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpan = document.querySelector('.typing-text');
    const typingDelay = 100;
    const erasingDelay = 50;
    const newRoleDelay = 2000;

    function type() {
        if (!typingSpan) return;
        const currentRole = textRoles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? erasingDelay : typingDelay;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = newRoleDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % textRoles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    
    setTimeout(type, 1000);

    // --- 4. Scroll Reveal Animation  ---
    const revealElements = document.querySelectorAll('.reveal-up');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px -50px -50px 0px" // Trigger slightly before element is in view
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 5. Interactive Click Animation --- 
    const interactiveElements = document.querySelectorAll('.nav-link, .btn, .contact-info-card, .social-links-sidebar a, .project-card, .icon-link');

    interactiveElements.forEach(el => {
        // Ensure element can contain the ripple properly
        if (window.getComputedStyle(el).position === 'static') {
            el.style.position = 'relative';
        }
        el.style.overflow = 'hidden';

        const triggerAnim = function(e) {
            this.classList.add('click-anim');
            
            // Ripple effect
            let ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            // Handle both touch and mouse events for X, Y coords
            const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
            const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
            
            const x = clientX - rect.left;
            const y = clientY - rect.top;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        };

        const removeAnim = function() {
            this.classList.remove('click-anim');
        };

        // Attach events for both mouse and touch interactions
        el.addEventListener('mousedown', triggerAnim);
        el.addEventListener('touchstart', triggerAnim, { passive: true });
        
        el.addEventListener('mouseup', removeAnim);
        el.addEventListener('mouseleave', removeAnim);
        el.addEventListener('touchend', removeAnim);
    });
});
