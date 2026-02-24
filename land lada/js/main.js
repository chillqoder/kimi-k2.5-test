/**
 * LADA Landing Page - Main JavaScript
 * Premium Tesla/Apple-inspired interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initNavigation();
    initScrollAnimations();
    initParallax();
    initRevealAnimations();
    initSmoothScroll();
    initVideoPlayer();
    initShowcaseSliders();
});

/**
 * Video Player Module
 * Handles YouTube video loading with fallback
 */
function initVideoPlayer() {
    const heroVideo = document.querySelector('.hero-video');
    const videoFallback = document.querySelector('.hero-video-fallback');
    
    if (!heroVideo || !videoFallback) {
        return;
    }

    const hideFallback = () => {
        videoFallback.style.opacity = '0';
        videoFallback.style.transition = 'opacity 1s ease';
    };

    const showFallback = () => {
        videoFallback.style.opacity = '1';
        videoFallback.style.zIndex = '3';
    };

    if (heroVideo.tagName === 'VIDEO') {
        heroVideo.addEventListener('loadedmetadata', () => {
            if (heroVideo.duration && heroVideo.duration > 9) {
                heroVideo.currentTime = 9;
            }
        }, { once: true });
        heroVideo.addEventListener('canplay', hideFallback, { once: true });
        heroVideo.addEventListener('error', showFallback);

        const playPromise = heroVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(showFallback);
        }
    } else {
        heroVideo.addEventListener('load', hideFallback, { once: true });
        heroVideo.addEventListener('error', showFallback);
    }

    setTimeout(() => {
        if (heroVideo.tagName === 'VIDEO') {
            if (heroVideo.readyState < 2) {
                showFallback();
            }
        } else if (videoFallback.style.opacity !== '0') {
            showFallback();
        }
    }, 5000);
}

/**
 * Navigation Module
 * Handles nav background on scroll and mobile menu toggle
 */
function initNavigation() {
    const nav = document.getElementById('nav');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    let lastScroll = 0;
    
    // Add background on scroll
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }, { passive: true });
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = navToggle.querySelectorAll('span');
            if (navToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
                
                // Show mobile menu
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.right = '0';
                navMenu.style.background = 'rgba(10, 10, 10, 0.98)';
                navMenu.style.padding = '2rem';
                navMenu.style.gap = '1.5rem';
                navMenu.style.backdropFilter = 'blur(20px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                navMenu.style.display = '';
            }
        });
    }
}

/**
 * Scroll Animations Module
 * Handles reveal animations when elements come into view
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                entry.target.classList.add('visible');
                
                // For tech cards, stagger the animation
                if (entry.target.classList.contains('tech-card')) {
                    const cards = document.querySelectorAll('.tech-card');
                    const index = Array.from(cards).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
                
                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe model sections
    document.querySelectorAll('.model-section').forEach(section => {
        observer.observe(section);
    });
    
    // Observe reveal elements
    const revealElements = document.querySelectorAll(
        '.reveal-text, .reveal-text-delayed, .reveal-fade, .reveal-card, .tech-card'
    );
    revealElements.forEach(el => observer.observe(el));
    
    // Observe showcase elements
    const showcaseElements = document.querySelectorAll('.spec-card, .info-block, .showcase-pricing');
    showcaseElements.forEach(el => observer.observe(el));
}

/**
 * Parallax Module
 * Creates subtle parallax effect on scroll
 */
function initParallax() {
    const heroVideo = document.querySelector('.hero-video-container');
    const showcaseSections = document.querySelectorAll('.car-showcase');
    
    let ticking = false;
    
    function updateParallax() {
        const scrollY = window.pageYOffset;
        
        // Hero video parallax
        if (heroVideo && scrollY < window.innerHeight) {
            const heroOffset = scrollY * 0.3;
            heroVideo.style.transform = `translateY(${heroOffset}px)`;
        }
        
        // Showcase sections parallax - active slide scale effect
        showcaseSections.forEach(section => {
            const activeSlide = section.querySelector('.showcase-slide.active');
            if (activeSlide) {
                const rect = section.getBoundingClientRect();
                const sectionCenter = rect.top + rect.height / 2;
                const viewportCenter = window.innerHeight / 2;
                const offset = (sectionCenter - viewportCenter) * 0.03;
                
                activeSlide.style.transform = `translateY(${offset}px) scale(1)`;
            }
        });
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });
}

/**
 * Reveal Animations Module
 * Adds staggered reveal effects to text elements
 */
function initRevealAnimations() {
    // Animate hero elements on load
    const heroLines = document.querySelectorAll('.hero-title .line');
    heroLines.forEach((line, index) => {
        line.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Add hover effects to tech cards
    const techCards = document.querySelectorAll('.tech-card');
    techCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to info blocks
    const infoBlocks = document.querySelectorAll('.info-block');
    infoBlocks.forEach(block => {
        block.addEventListener('mouseenter', () => {
            block.style.transform = 'translateY(-5px)';
            block.style.background = 'rgba(255, 255, 255, 0.06)';
        });
        
        block.addEventListener('mouseleave', () => {
            block.style.transform = 'translateY(0)';
            block.style.background = 'rgba(255, 255, 255, 0.03)';
        });
    });
}

/**
 * Smooth Scroll Module
 * Handles smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Performance Optimization
 * Preload critical resources
 */
if ('IntersectionObserver' in window) {
    // Lazy load images that are below the fold
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

/**
 * Handle reduced motion preference
 */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable complex animations for users who prefer reduced motion
    document.documentElement.style.setProperty('--transition-slow', '0.01ms');
    document.documentElement.style.setProperty('--transition-medium', '0.01ms');
    document.documentElement.style.setProperty('--transition-fast', '0.01ms');
}

/**
 * Scroll Progress Indicator (Optional Enhancement)
 */
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 2px;
        background: var(--color-accent);
        z-index: 10000;
        transition: width 0.1s ease-out;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }, { passive: true });
}

// Uncomment to enable scroll progress bar
// initScrollProgress();

/**
 * Showcase Sliders Module
 * Handles car showcase image sliders
 */
function initShowcaseSliders() {
    const sliders = document.querySelectorAll('.showcase-slider');
    
    sliders.forEach(slider => {
        const slides = slider.querySelectorAll('.showcase-slide');
        const prevBtn = slider.querySelector('.showcase-btn.prev');
        const nextBtn = slider.querySelector('.showcase-btn.next');
        const dotsContainer = slider.querySelector('.showcase-dots');
        
        if (!slides.length) return;
        
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'showcase-dot' + (index === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
        
        const dots = dotsContainer.querySelectorAll('.showcase-dot');
        
        function updateSlides() {
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === currentSlide);
            });
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }
        
        function goToSlide(index) {
            currentSlide = index;
            updateSlides();
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlides();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlides();
        }
        
        // Event listeners
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        
        // Auto-play (optional)
        let autoPlayInterval;
        const startAutoPlay = () => {
            autoPlayInterval = setInterval(nextSlide, 5000);
        };
        
        const stopAutoPlay = () => {
            clearInterval(autoPlayInterval);
        };
        
        // Start auto-play when slider is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startAutoPlay();
                } else {
                    stopAutoPlay();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(slider);
        
        // Pause on hover
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
    });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initScrollAnimations,
        initParallax,
        initRevealAnimations,
        initSmoothScroll,
        initShowcaseSliders
    };
}
