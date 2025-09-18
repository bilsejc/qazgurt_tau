// Mobile Optimizations and Performance Enhancements

// Touch event handling for mobile devices
function initTouchControls() {
    const modelContainer = document.getElementById('three-container');
    
    if (modelContainer && 'ontouchstart' in window) {
        let touchStartX = 0;
        let touchStartY = 0;
        let isTouching = false;
        
        modelContainer.addEventListener('touchstart', (e) => {
            e.preventDefault();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isTouching = true;
        });
        
        modelContainer.addEventListener('touchmove', (e) => {
            if (!isTouching) return;
            e.preventDefault();
            
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            
            const deltaX = touchX - touchStartX;
            const deltaY = touchY - touchStartY;
            
            // Rotate camera based on touch movement
            if (controls) {
                controls.azimuthAngle += deltaX * 0.01;
                controls.polarAngle += deltaY * 0.01;
            }
            
            touchStartX = touchX;
            touchStartY = touchY;
        });
        
        modelContainer.addEventListener('touchend', (e) => {
            e.preventDefault();
            isTouching = false;
        });
    }
}

// Performance monitoring and optimization
function initPerformanceOptimizations() {
    // Reduce animation quality on low-end devices
    const isLowEndDevice = navigator.hardwareConcurrency <= 2 || 
                          navigator.deviceMemory <= 2 ||
                          /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isLowEndDevice) {
        // Reduce Three.js quality
        if (renderer) {
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
            renderer.shadowMap.enabled = false;
        }
        
        // Reduce animation complexity
        gsap.globalTimeline.timeScale(0.8);
        
        // Disable some heavy animations
        document.body.classList.add('low-performance');
    }
    
    // Monitor frame rate
    let frameCount = 0;
    let lastTime = performance.now();
    
    function monitorFPS() {
        frameCount++;
        const currentTime = performance.now();
        
        if (currentTime - lastTime >= 1000) {
            const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
            
            if (fps < 30) {
                // Reduce quality if FPS is too low
                if (renderer) {
                    renderer.setPixelRatio(0.5);
                }
            }
            
            frameCount = 0;
            lastTime = currentTime;
        }
        
        requestAnimationFrame(monitorFPS);
    }
    
    monitorFPS();
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Preload critical resources
function preloadCriticalResources() {
    const criticalImages = [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Mobile-specific CSS optimizations
function addMobileStyles() {
    const mobileStyles = `
        @media (max-width: 768px) {
            /* Reduce animation complexity on mobile */
            .low-performance * {
                animation-duration: 0.3s !important;
                transition-duration: 0.3s !important;
            }
            
            /* Optimize 3D model container for mobile */
            #three-container {
                height: 300px !important;
            }
            
            /* Reduce shadow complexity */
            .geo-card, .gallery-item, .model-container {
                box-shadow: 0 5px 15px rgba(0,0,0,0.1) !important;
            }
            
            /* Optimize text rendering */
            body {
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
            }
            
            /* Reduce motion for users who prefer it */
            @media (prefers-reduced-motion: reduce) {
                *, *::before, *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            }
        }
        
        /* Touch-friendly button sizes */
        @media (max-width: 768px) {
            .cta-button, .control-buttons button, .social-link {
                min-height: 44px;
                min-width: 44px;
            }
        }
        
        /* Optimize scrolling performance */
        .smooth-scroll {
            -webkit-overflow-scrolling: touch;
            scroll-behavior: smooth;
        }
        
        /* Reduce repaints */
        .gallery-item img, .history-image img {
            will-change: transform;
            transform: translateZ(0);
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = mobileStyles;
    document.head.appendChild(styleSheet);
}

// Battery and network awareness
function initAdaptiveFeatures() {
    // Battery API (if available)
    if ('getBattery' in navigator) {
        navigator.getBattery().then(battery => {
            if (battery.level < 0.2) {
                // Reduce animations when battery is low
                gsap.globalTimeline.timeScale(0.5);
                document.body.classList.add('battery-saver');
            }
        });
    }
    
    // Network information (if available)
    if ('connection' in navigator) {
        const connection = navigator.connection;
        
        if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
            // Reduce image quality for slow connections
            document.body.classList.add('slow-connection');
        }
    }
}

// Viewport optimization for mobile
function optimizeViewport() {
    // Prevent zoom on input focus (iOS)
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
        viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
    }
    
    // Prevent pull-to-refresh on mobile
    document.addEventListener('touchstart', (e) => {
        if (e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });
    
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// Initialize all mobile optimizations
function initMobileOptimizations() {
    initTouchControls();
    initPerformanceOptimizations();
    initLazyLoading();
    preloadCriticalResources();
    addMobileStyles();
    initAdaptiveFeatures();
    optimizeViewport();
}

// Export for use in main script
window.initMobileOptimizations = initMobileOptimizations;
