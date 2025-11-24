// Scroll animations and theme functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initTheme();
    initScrollAnimations();
    initSkillsAnimation();
    initNavigation();
    initTypewriter();
    initMobileSidebar();
    initCertificateFunctions();
    initFormHandling();
    
    // Add theme toggle button to the page
    createThemeToggle();
    
    // Add scroll progress indicator
    createScrollProgress();
});

// Theme functionality
function initTheme() {
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    // Add theme class to body for transitions
    document.body.classList.add('theme-transition');
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update theme toggle button icon
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function createThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.setAttribute('aria-label', 'Toggle dark mode');
    themeToggle.addEventListener('click', toggleTheme);
    document.body.appendChild(themeToggle);
}

// Scroll animations
function initScrollAnimations() {
    // Create intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Add staggered animation for cards
                if (entry.target.classList.contains('stagger-parent')) {
                    const children = entry.target.querySelectorAll('.stagger-child');
                    children.forEach((child, index) => {
                        child.style.setProperty('--delay', index);
                        child.classList.add('scroll-animate');
                        setTimeout(() => {
                            child.classList.add('animated');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-animate classes
    const animateElements = document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale');
    animateElements.forEach(el => observer.observe(el));

    // Observe staggered containers
    const staggerContainers = document.querySelectorAll('.stagger-parent');
    staggerContainers.forEach(container => observer.observe(container));
}

// Enhanced skills animation
function initSkillsAnimation() {
    const skillsContainers = document.querySelectorAll('.skills-scroll-container');
    
    skillsContainers.forEach(container => {
        const track = container.querySelector('.skills-scroll-track');
        
        // Clone skills for seamless looping
        const originalContent = track.innerHTML;
        track.innerHTML = originalContent + originalContent;
        
        // Calculate animation parameters
        const firstSkill = track.querySelector('.skill-logo-card');
        const skillWidth = firstSkill.offsetWidth;
        const gap = 32; // 2rem in pixels
        const skillsPerSet = track.children.length / 2;
        const setWidth = (skillWidth + gap) * skillsPerSet - gap;
        
        let animationId;
        let position = 0;
        const speed = 0.8; // pixels per frame
        
        function animate() {
            position -= speed;
            
            // Reset position when we've scrolled one full set
            if (Math.abs(position) >= setWidth) {
                position = 0;
            }
            
            track.style.transform = `translateX(${position}px)`;
            animationId = requestAnimationFrame(animate);
        }
        
        // Start animation
        animate();
        
        // Pause/resume on hover
        container.addEventListener('mouseenter', () => {
            cancelAnimationFrame(animationId);
        });
        
        container.addEventListener('mouseleave', () => {
            animationId = requestAnimationFrame(animate);
        });
        
        // Pause when not in viewport for performance
        const visibilityObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animationId = requestAnimationFrame(animate);
                } else {
                    cancelAnimationFrame(animationId);
                }
            });
        });
        
        visibilityObserver.observe(container);
    });
}

// Navigation and smooth scrolling
function initNavigation() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                closeMobileSidebar();
            }
        });
    });
}

// Typewriter effect
function initTypewriter() {
    const typewriterElement = document.querySelector('.typewriter-text');
    if (typewriterElement) {
        const roles = [
            "Frontend Developer & UI Designer",
            "Network Technician",
            "Windows Server Administrator",
            "IT Support Specialist"
        ];
        
        let currentRole = 0;
        
        function updateTypewriter() {
            typewriterElement.textContent = roles[currentRole];
            currentRole = (currentRole + 1) % roles.length;
        }
        
        setInterval(updateTypewriter, 4000);
    }
    
    // Initialize name animation
    splitNameIntoLetters();
}

function splitNameIntoLetters() {
    const ivanElement = document.querySelector('.name-ivan');
    const bationElement = document.querySelector('.name-bation');
    
    if (ivanElement && bationElement) {
        const ivanText = "Ivan";
        const bationText = "Bation";
        
        ivanElement.innerHTML = '';
        bationElement.innerHTML = '';
        
        for (let i = 0; i < ivanText.length; i++) {
            const span = document.createElement('span');
            span.textContent = ivanText[i];
            ivanElement.appendChild(span);
        }
        
        for (let i = 0; i < bationText.length; i++) {
            const span = document.createElement('span');
            span.textContent = bationText[i];
            bationElement.appendChild(span);
        }
    }
}

// Mobile sidebar
function initMobileSidebar() {
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileSidebar = document.getElementById('mobileSidebar');
    const closeSidebar = document.getElementById('closeSidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const sidebarContent = mobileSidebar.querySelector('.transform');
    
    function openMobileSidebar() {
        mobileSidebar.classList.remove('hidden');
        setTimeout(() => {
            sidebarContent.classList.remove('translate-x-full');
        }, 10);
        document.body.style.overflow = 'hidden';
    }
    
    function closeMobileSidebar() {
        sidebarContent.classList.add('translate-x-full');
        setTimeout(() => {
            mobileSidebar.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 300);
    }
    
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', openMobileSidebar);
    }
    
    if (closeSidebar) {
        closeSidebar.addEventListener('click', closeMobileSidebar);
    }
    
    if (sidebarBackdrop) {
        sidebarBackdrop.addEventListener('click', closeMobileSidebar);
    }
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !mobileSidebar.classList.contains('hidden')) {
            closeMobileSidebar();
        }
    });
}

// Certificate functions
function initCertificateFunctions() {
    window.currentCertificateIndex = 0;
    window.certificates = [
        { src: 'nc2.jpg', title: 'NCII Certification' },
        { src: 'certificate-placeholder.jpg', title: 'Web Development Certification' },
        { src: 'certificate-placeholder.jpg', title: 'IT Security Certification' }
    ];
}

function openFullscreen(src, title) {
    const modal = document.getElementById('fullscreenModal');
    const certificateImg = document.getElementById('fullscreenCertificate');
    const certificateTitle = document.getElementById('certificateTitle');
    
    currentCertificateIndex = certificates.findIndex(cert => cert.src === src);
    
    certificateImg.src = src;
    certificateTitle.textContent = title;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    
    document.addEventListener('keydown', handleKeyboardNavigation);
}

function closeFullscreen() {
    const modal = document.getElementById('fullscreenModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
    
    document.removeEventListener('keydown', handleKeyboardNavigation);
}

function handleKeyboardNavigation(e) {
    if (e.key === 'Escape') {
        closeFullscreen();
    } else if (e.key === 'ArrowLeft') {
        navigateCertificate(-1);
    } else if (e.key === 'ArrowRight') {
        navigateCertificate(1);
    }
}

function navigateCertificate(direction) {
    currentCertificateIndex += direction;
    
    if (currentCertificateIndex < 0) {
        currentCertificateIndex = certificates.length - 1;
    } else if (currentCertificateIndex >= certificates.length) {
        currentCertificateIndex = 0;
    }
    
    const certificate = certificates[currentCertificateIndex];
    const certificateImg = document.getElementById('fullscreenCertificate');
    const certificateTitle = document.getElementById('certificateTitle');
    
    certificateImg.src = certificate.src;
    certificateTitle.textContent = certificate.title;
}

function downloadCertificate() {
    const certificateImg = document.getElementById('fullscreenCertificate');
    const link = document.createElement('a');
    link.href = certificateImg.src;
    link.download = `certificate-${certificates[currentCertificateIndex].title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Form handling
function initFormHandling() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            showNotification('Thank you for your message! I will get back to you soon.', 'success');
            this.reset();
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `custom-notification fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transform transition-all duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' : 
        type === 'error' ? 'bg-red-500 text-white' : 
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('transform');
        notification.classList.add('translate-x-0');
    }, 10);
    
    setTimeout(() => {
        notification.classList.add('opacity-0', 'transform', '-translate-y-2');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
    
    notification.addEventListener('click', () => {
        notification.classList.add('opacity-0', 'transform', '-translate-y-2');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
}

// Scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'skill-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const winHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset;
        const trackLength = docHeight - winHeight;
        const progress = Math.floor((scrollTop / trackLength) * 100);
        progressBar.style.width = progress + '%';
    });
}

// Viewport units for mobile
function setViewportUnits() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

window.addEventListener('resize', setViewportUnits);
window.addEventListener('orientationchange', setViewportUnits);
setViewportUnits();

// Close modal when clicking on the backdrop
document.getElementById('fullscreenModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeFullscreen();
    }
});

// Console greeting
console.log('🚀 Welcome to Ivan Bation\'s Portfolio!');
console.log('💻 Frontend Developer & IT Specialist');
console.log('📧 Contact: bationivan8@gmail.com');

// Export functions for global access
window.Portfolio = {
    openFullscreen,
    closeFullscreen,
    navigateCertificate,
    downloadCertificate,
    showNotification,
    toggleTheme
};