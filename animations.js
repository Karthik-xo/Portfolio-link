// Advanced animations and effects
class AnimationController {
    constructor() {
        this.observers = new Map();
        this.animations = new Map();
        this.init();
    }

    init() {
        this.initScrollAnimations();
        this.initHoverEffects();
        this.initLoadingAnimations();
        this.initParallaxEffects();
        this.initMorphingElements();
    }

    // Scroll-triggered animations
    initScrollAnimations() {
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target);
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });

        // Elements to animate on scroll
        const animatedElements = document.querySelectorAll([
            '.hero-text > *',
            '.hero-image',
            '.about-text',
            '.about-skills',
            '.skill-item',
            '.project-card',
            '.contact-item',
            '.contact-form'
        ].join(', '));

        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
            scrollObserver.observe(el);
        });

        this.observers.set('scroll', scrollObserver);
    }

    // Trigger specific animations
    triggerAnimation(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Add specific animations based on element class
        if (element.classList.contains('skill-item')) {
            this.animateSkillItem(element);
        } else if (element.classList.contains('project-card')) {
            this.animateProjectCard(element);
        } else if (element.classList.contains('hero-image')) {
            this.animateHeroImage(element);
        }
    }

    // Skill item animation
    animateSkillItem(element) {
        const icon = element.querySelector('.skill-icon');
        const progressBar = element.querySelector('.skill-progress');
        
        if (icon) {
            icon.style.animation = 'bounce 0.6s ease-out 0.3s';
        }
        
        if (progressBar) {
            const width = progressBar.getAttribute('data-width');
            setTimeout(() => {
                progressBar.style.width = width;
            }, 500);
        }
    }

    // Project card animation
    animateProjectCard(element) {
        const image = element.querySelector('.project-image img');
        if (image) {
            image.style.animation = 'scaleIn 0.6s ease-out 0.2s';
        }
    }

    // Hero image animation
    animateHeroImage(element) {
        const img = element.querySelector('.profile-img');
        const glow = element.querySelector('.image-glow');
        
        if (img) {
            img.style.animation = 'fadeInRight 0.8s ease-out';
        }
        
        if (glow) {
            glow.style.animation = 'pulse 2s ease-in-out infinite 1s';
        }
    }

    // Hover effects
    initHoverEffects() {
        // Enhanced button hover effects
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', (e) => {
                this.createRippleEffect(e);
            });
        });

        // Project card hover effects
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateProjectHover(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.animateProjectHover(card, false);
            });
        });

        // Social link hover effects
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                link.style.animation = 'pulse 0.6s ease-out';
            });
        });
    }

    // Ripple effect for buttons
    createRippleEffect(e) {
        const button = e.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;

        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Project card hover animation
    animateProjectHover(card, isEntering) {
        const image = card.querySelector('.project-image img');
        const overlay = card.querySelector('.project-overlay');
        const content = card.querySelector('.project-content');

        if (isEntering) {
            if (image) {
                image.style.transform = 'scale(1.1)';
                image.style.filter = 'brightness(0.8)';
            }
            if (overlay) {
                overlay.style.opacity = '1';
            }
            if (content) {
                content.style.transform = 'translateY(-5px)';
            }
        } else {
            if (image) {
                image.style.transform = 'scale(1)';
                image.style.filter = 'brightness(1)';
            }
            if (overlay) {
                overlay.style.opacity = '0';
            }
            if (content) {
                content.style.transform = 'translateY(0)';
            }
        }
    }

    // Loading animations
    initLoadingAnimations() {
        // Stagger animation for elements
        const staggerElements = document.querySelectorAll('.skills-grid .skill-item');
        staggerElements.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.1}s`;
        });

        // Loading skeleton effect
        const skeletonElements = document.querySelectorAll('.skeleton');
        skeletonElements.forEach(el => {
            setTimeout(() => {
                el.classList.remove('skeleton');
            }, 1000);
        });
    }

    // Parallax effects
    initParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.hero-particles');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            parallaxElements.forEach(el => {
                el.style.transform = `translateY(${rate}px)`;
            });
        });
    }

    // Morphing elements
    initMorphingElements() {
        // Logo morphing animation
        const logo = document.querySelector('.logo-text');
        if (logo) {
            this.createMorphingText(logo);
        }

        // Section title morphing
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(title => {
            this.addTextRevealAnimation(title);
        });
    }

    // Morphing text effect
    createMorphingText(element) {
        const text = element.textContent;
        element.innerHTML = '';
        
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.cssText = `
                display: inline-block;
                animation: morphChar 0.6s ease-out ${index * 0.1}s;
                transform: translateY(20px);
                opacity: 0;
            `;
            element.appendChild(span);
            
            setTimeout(() => {
                span.style.transform = 'translateY(0)';
                span.style.opacity = '1';
            }, index * 100);
        });
    }

    // Text reveal animation
    addTextRevealAnimation(element) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.revealText(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(element);
    }

    // Reveal text character by character
    revealText(element) {
        const text = element.textContent;
        element.innerHTML = '';
        
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.opacity = '0';
            element.appendChild(span);
            
            setTimeout(() => {
                span.style.transition = 'opacity 0.05s ease-out';
                span.style.opacity = '1';
            }, index * 50);
        });
    }

    // Floating particles animation
    createFloatingParticles() {
        const particleContainer = document.querySelector('.hero-particles');
        if (!particleContainer) return;

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            
            const size = Math.random() * 6 + 2;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 20;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 50%;
                left: ${x}%;
                top: ${y}%;
                animation: floatParticle ${duration}s ${delay}s infinite ease-in-out;
                pointer-events: none;
            `;

            particleContainer.appendChild(particle);
        }
    }

    // Mouse trail effect
    initMouseTrail() {
        const trail = [];
        const trailLength = 10;

        document.addEventListener('mousemove', (e) => {
            trail.push({ x: e.clientX, y: e.clientY });
            
            if (trail.length > trailLength) {
                trail.shift();
            }

            this.updateMouseTrail(trail);
        });
    }

    updateMouseTrail(trail) {
        trail.forEach((point, index) => {
            let trailElement = document.getElementById(`trail-${index}`);
            
            if (!trailElement) {
                trailElement = document.createElement('div');
                trailElement.id = `trail-${index}`;
                trailElement.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: rgba(59, 130, 246, 0.5);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    transition: all 0.1s ease-out;
                `;
                document.body.appendChild(trailElement);
            }

            const opacity = (index + 1) / trail.length;
            const scale = opacity;
            
            trailElement.style.left = point.x - 5 + 'px';
            trailElement.style.top = point.y - 5 + 'px';
            trailElement.style.opacity = opacity;
            trailElement.style.transform = `scale(${scale})`;
        });
    }

    // Cleanup method
    destroy() {
        this.observers.forEach(observer => {
            observer.disconnect();
        });
        this.observers.clear();
        this.animations.clear();
    }
}

// CSS animations to be injected
const additionalAnimations = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }

    @keyframes morphChar {
        0% {
            transform: translateY(20px) rotateX(90deg);
            opacity: 0;
        }
        50% {
            transform: translateY(-10px) rotateX(0deg);
            opacity: 0.5;
        }
        100% {
            transform: translateY(0) rotateX(0deg);
            opacity: 1;
        }
    }

    @keyframes floatParticle {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 1;
        }
        33% {
            transform: translateY(-30px) rotate(120deg);
            opacity: 0.8;
        }
        66% {
            transform: translateY(-60px) rotate(240deg);
            opacity: 0.6;
        }
    }

    @keyframes textGlow {
        0%, 100% {
            text-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
        }
        50% {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
        }
    }

    @keyframes cardFloat {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-10px);
        }
    }

    .floating-animation {
        animation: cardFloat 3s ease-in-out infinite;
    }

    .text-glow-animation {
        animation: textGlow 2s ease-in-out infinite;
    }
`;

// Inject additional CSS
function injectAnimationCSS() {
    const style = document.createElement('style');
    style.textContent = additionalAnimations;
    document.head.appendChild(style);
}

// Initialize animation controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    injectAnimationCSS();
    const animationController = new AnimationController();
    
    // Make it globally accessible for debugging
    window.animationController = animationController;
    
    // Optional: Initialize mouse trail (can be resource intensive)
    // animationController.initMouseTrail();
    
    // Create floating particles
    animationController.createFloatingParticles();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationController;
}