// Three.js 3D Model Setup
let scene, camera, renderer, controls, mountain;
let wireframeMode = false;
let currentModel = null;
let modelLoaders = {};

// Initialize Three.js scene
function initThreeJS() {
    const container = document.getElementById('three-container');
    
    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb); // Sky blue
    
    // Camera
    camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 5, 10);
    
    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    
    // Controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2;
    controls.minDistance = 5;
    controls.maxDistance = 20;
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);
    
    // Initialize model loaders
    initModelLoaders();
    
    // Try to load custom model first, fallback to procedural
    loadCustomModel('preloaded-models/kazygurt-mountain.glb').catch(() => {
        console.log('Custom model not found, using procedural mountain');
        createMountain();
    });
    
    // Start animation loop
    animate();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
}

// Initialize model loaders for different formats
function initModelLoaders() {
    // GLTF/GLB Loader
    modelLoaders.gltf = new THREE.GLTFLoader();
    
    // OBJ Loader
    modelLoaders.obj = new THREE.OBJLoader();
    
    // FBX Loader (requires additional script)
    if (typeof THREE.FBXLoader !== 'undefined') {
        modelLoaders.fbx = new THREE.FBXLoader();
    }
}

// Load custom 3D model based on file extension
function loadCustomModel(modelPath) {
    return new Promise((resolve, reject) => {
        const extension = modelPath.split('.').pop().toLowerCase();
        
        // Remove existing model
        if (currentModel) {
            scene.remove(currentModel);
            currentModel = null;
        }
        
        switch (extension) {
            case 'glb':
            case 'gltf':
                loadGLTFModel(modelPath).then(resolve).catch(reject);
                break;
            case 'obj':
                loadOBJModel(modelPath).then(resolve).catch(reject);
                break;
            case 'fbx':
                if (modelLoaders.fbx) {
                    loadFBXModel(modelPath).then(resolve).catch(reject);
                } else {
                    reject(new Error('FBX loader not available'));
                }
                break;
            default:
                reject(new Error(`Unsupported file format: ${extension}`));
        }
    });
}

// Load GLTF/GLB model
function loadGLTFModel(modelPath) {
    return new Promise((resolve, reject) => {
        modelLoaders.gltf.load(
            modelPath,
            (gltf) => {
                const model = gltf.scene;
                
                // Scale and position the model
                model.scale.set(2, 2, 2);
                model.position.y = -2;
                
                // Enable shadows
                model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                });
                
                scene.add(model);
                currentModel = model;
                mountain = model;
                
                console.log('GLTF model loaded successfully');
                resolve(model);
            },
            (progress) => {
                console.log('Loading progress:', (progress.loaded / progress.total * 100) + '%');
            },
            (error) => {
                console.error('Error loading GLTF model:', error);
                reject(error);
            }
        );
    });
}

// Load OBJ model
function loadOBJModel(modelPath) {
    return new Promise((resolve, reject) => {
        modelLoaders.obj.load(
            modelPath,
            (obj) => {
                // Scale and position the model
                obj.scale.set(2, 2, 2);
                obj.position.y = -2;
                
                // Enable shadows
                obj.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                        
                        // Add basic material if none exists
                        if (!child.material) {
                            child.material = new THREE.MeshLambertMaterial({
                                color: 0x2d5016
                            });
                        }
                    }
                });
                
                scene.add(obj);
                currentModel = obj;
                mountain = obj;
                
                console.log('OBJ model loaded successfully');
                resolve(obj);
            },
            (progress) => {
                console.log('Loading progress:', (progress.loaded / progress.total * 100) + '%');
            },
            (error) => {
                console.error('Error loading OBJ model:', error);
                reject(error);
            }
        );
    });
}

// Load FBX model
function loadFBXModel(modelPath) {
    return new Promise((resolve, reject) => {
        modelLoaders.fbx.load(
            modelPath,
            (fbx) => {
                // Scale and position the model
                fbx.scale.set(2, 2, 2);
                fbx.position.y = -2;
                
                // Enable shadows
                fbx.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                });
                
                scene.add(fbx);
                currentModel = fbx;
                mountain = fbx;
                
                console.log('FBX model loaded successfully');
                resolve(fbx);
            },
            (progress) => {
                console.log('Loading progress:', (progress.loaded / progress.total * 100) + '%');
            },
            (error) => {
                console.error('Error loading FBX model:', error);
                reject(error);
            }
        );
    });
}

// Create procedural mountain
function createMountain() {
    const geometry = new THREE.ConeGeometry(3, 8, 8);
    
    // Modify vertices to create more realistic mountain shape
    const vertices = geometry.attributes.position.array;
    for (let i = 0; i < vertices.length; i += 3) {
        const x = vertices[i];
        const y = vertices[i + 1];
        const z = vertices[i + 2];
        
        // Add some randomness to create natural mountain shape
        const noise = Math.random() * 0.5;
        vertices[i] = x + (Math.random() - 0.5) * noise;
        vertices[i + 1] = y + (Math.random() - 0.5) * noise * 0.5;
        vertices[i + 2] = z + (Math.random() - 0.5) * noise;
    }
    
    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();
    
    // Create material
    const material = new THREE.MeshLambertMaterial({
        color: 0x2d5016, // Dark green
        wireframe: false
    });
    
    // Create mountain mesh
    mountain = new THREE.Mesh(geometry, material);
    mountain.castShadow = true;
    mountain.receiveShadow = true;
    mountain.position.y = -2;
    scene.add(mountain);
    
    // Add some rocks around the base
    for (let i = 0; i < 10; i++) {
        const rockGeometry = new THREE.SphereGeometry(0.2 + Math.random() * 0.3, 6, 4);
        const rockMaterial = new THREE.MeshLambertMaterial({
            color: 0x8b4513 // Brown
        });
        const rock = new THREE.Mesh(rockGeometry, rockMaterial);
        
        const angle = (i / 10) * Math.PI * 2;
        const radius = 4 + Math.random() * 2;
        rock.position.x = Math.cos(angle) * radius;
        rock.position.z = Math.sin(angle) * radius;
        rock.position.y = -2;
        rock.scale.setScalar(0.5 + Math.random() * 0.5);
        
        scene.add(rock);
    }
    
    // Add ground plane
    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshLambertMaterial({
        color: 0x8fbc8f // Light green
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -2;
    ground.receiveShadow = true;
    scene.add(ground);
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Rotate mountain slowly
    if (mountain) {
        mountain.rotation.y += 0.005;
    }
    
    controls.update();
    renderer.render(scene, camera);
}

// Handle window resize
function onWindowResize() {
    const container = document.getElementById('three-container');
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

// Control functions
function resetView() {
    camera.position.set(0, 5, 10);
    controls.reset();
}

function toggleWireframe() {
    wireframeMode = !wireframeMode;
    if (mountain) {
        mountain.material.wireframe = wireframeMode;
    }
}

// GSAP Animations
function initAnimations() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero animations
    gsap.from('.hero-title', {
        duration: 1.5,
        y: 100,
        opacity: 0,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-subtitle', {
        duration: 1.5,
        y: 50,
        opacity: 0,
        delay: 0.3,
        ease: 'power3.out'
    });
    
    gsap.from('.cta-button', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.6,
        ease: 'back.out(1.7)'
    });
    
    // Section animations
    gsap.from('.section-title', {
        scrollTrigger: {
            trigger: '.section-title',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
    });
    
    // History section
    gsap.from('.history-text', {
        scrollTrigger: {
            trigger: '.history-text',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        x: -100,
        opacity: 0,
        ease: 'power3.out'
    });
    
    gsap.from('.history-image', {
        scrollTrigger: {
            trigger: '.history-image',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        x: 100,
        opacity: 0,
        ease: 'power3.out'
    });
    
    // Geography cards
    gsap.from('.geo-card', {
        scrollTrigger: {
            trigger: '.geography-grid',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    // 3D Model section
    gsap.from('.model-container', {
        scrollTrigger: {
            trigger: '.model-container',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        scale: 0.8,
        opacity: 0,
        ease: 'power3.out'
    });
    
    // Gallery items
    gsap.from('.gallery-item', {
        scrollTrigger: {
            trigger: '.gallery',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.3,
        ease: 'power3.out'
    });
    
    // Parallax effect for hero background
    gsap.to('.clouds', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -100,
        ease: 'none'
    });
    
    gsap.to('.mountain-silhouette', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 50,
        ease: 'none'
    });
}

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(45, 80, 22, 0.98)';
        } else {
            navbar.style.background = 'rgba(45, 80, 22, 0.95)';
        }
    });
}

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Interactive elements
function initInteractiveElements() {
    // Geography cards hover effects
    const geoCards = document.querySelectorAll('.geo-card');
    geoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                duration: 0.3,
                scale: 1.05,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });
    
    // Gallery items hover effects
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item.querySelector('img'), {
                duration: 0.5,
                scale: 1.1,
                ease: 'power2.out'
            });
        });
        
        item.addEventListener('mouseleave', () => {
            gsap.to(item.querySelector('img'), {
                duration: 0.5,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });
    
    // CTA button hover effect
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('mouseenter', () => {
        gsap.to(ctaButton, {
            duration: 0.3,
            scale: 1.05,
            ease: 'power2.out'
        });
    });
    
    ctaButton.addEventListener('mouseleave', () => {
        gsap.to(ctaButton, {
            duration: 0.3,
            scale: 1,
            ease: 'power2.out'
        });
    });
}

// 3D Model controls
function initModelControls() {
    const resetButton = document.getElementById('reset-view');
    const wireframeButton = document.getElementById('toggle-wireframe');
    
    if (resetButton) {
        resetButton.addEventListener('click', resetView);
    }
    
    if (wireframeButton) {
        wireframeButton.addEventListener('click', toggleWireframe);
    }
}

// Loading animation
function initLoadingAnimation() {
    // Create loading screen
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="mountain-loader"></div>
            <p>Загрузка...</p>
        </div>
    `;
    
    // Add loader styles
    const loaderStyles = `
        .loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #87ceeb 0%, #8fbc8f 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        }
        
        .loader-content {
            text-align: center;
            color: white;
        }
        
        .mountain-loader {
            width: 60px;
            height: 60px;
            border-left: 30px solid transparent;
            border-right: 30px solid transparent;
            border-bottom: 60px solid #2d5016;
            margin: 0 auto 20px;
            animation: mountainPulse 2s infinite;
        }
        
        @keyframes mountainPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = loaderStyles;
    document.head.appendChild(styleSheet);
    
    document.body.appendChild(loader);
    
    // Hide loader when everything is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            gsap.to(loader, {
                duration: 0.5,
                opacity: 0,
                onComplete: () => {
                    loader.remove();
                }
            });
        }, 1000);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLoadingAnimation();
    initNavigation();
    initAnimations();
    initInteractiveElements();
    initModelControls();
    
    // Initialize mobile optimizations
    if (typeof initMobileOptimizations === 'function') {
        initMobileOptimizations();
    }
    
    // Initialize Three.js after a short delay to ensure DOM is ready
    setTimeout(() => {
        initThreeJS();
    }, 100);
});

// Handle page visibility change (pause/resume animations)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is hidden
        gsap.globalTimeline.pause();
    } else {
        // Resume animations when page is visible
        gsap.globalTimeline.resume();
    }
});

// Performance optimization: throttle scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(() => {
        // Scroll-based animations are handled by GSAP ScrollTrigger
    }, 16); // ~60fps
});

// Export functions for global access
window.scrollToSection = scrollToSection;
window.resetView = resetView;
window.toggleWireframe = toggleWireframe;
window.loadCustomModel = loadCustomModel;
window.createMountain = createMountain;
