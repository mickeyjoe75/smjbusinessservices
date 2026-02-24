/* =========================================
   SMJ Business Services — Script
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar scroll effect ---
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- Mobile nav toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // --- Animated counters ---
    const stats = document.querySelectorAll('.stat');
    let countersStarted = false;

    const animateCounters = () => {
        stats.forEach(stat => {
            const target = parseInt(stat.dataset.count);
            const numberEl = stat.querySelector('.stat-number');
            const duration = 2000;
            const start = performance.now();

            const update = (now) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                numberEl.textContent = Math.round(target * eased);
                if (progress < 1) requestAnimationFrame(update);
            };
            requestAnimationFrame(update);
        });
    };

    // --- Skill bars animation ---
    const skillBars = document.querySelectorAll('.skill-bar');
    let skillBarsAnimated = false;

    const animateSkillBars = () => {
        skillBars.forEach((bar, i) => {
            const level = bar.dataset.level;
            const fill = bar.querySelector('.bar-fill');
            setTimeout(() => {
                fill.style.width = level + '%';
            }, i * 100);
        });
    };

    // --- Timeline animation ---
    const timelineItems = document.querySelectorAll('.timeline-item');

    // --- Intersection Observer ---
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Counter animation
                if (entry.target.closest('.hero') && !countersStarted) {
                    countersStarted = true;
                    animateCounters();
                }
                // Skill bars
                if (entry.target.closest('.expertise') && !skillBarsAnimated) {
                    skillBarsAnimated = true;
                    animateSkillBars();
                }
                // Timeline items
                if (entry.target.classList.contains('timeline-item')) {
                    entry.target.classList.add('visible');
                }
                // Service cards
                if (entry.target.classList.contains('service-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.hero-stats, .expertise, .timeline-item, .service-card').forEach(el => {
        if (el.classList.contains('service-card')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease-out';
        }
        observer.observe(el);
    });

    // Stagger service card animations
    document.querySelectorAll('.service-card').forEach((card, i) => {
        card.style.transitionDelay = (i * 0.1) + 's';
    });

    // --- Hero particles ---
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (6 + Math.random() * 6) + 's';
        particle.style.width = (1 + Math.random() * 2) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Initial check for visible elements ---
    handleScroll();
});
