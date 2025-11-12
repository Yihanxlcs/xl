// Loading animation
window.addEventListener('load', function() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    setTimeout(() => {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
        }, 500);
    }, 1000);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CTA button click - redirect to test page
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
        e.preventDefault();
        // Redirect to test page after a brief delay for animation
        setTimeout(() => {
            window.location.href = 'test.html';
        }, 300);
    });
}

// Check if we're on the index page before adding specific index page event listeners
    if (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) {
        // Start Test Button Event
        const startTestButton = document.querySelector('.start-test-btn');
        if (startTestButton) {
            startTestButton.addEventListener('click', function() {
                // Add delay for transition effect
                setTimeout(() => {
                    window.location.href = 'test.html';
                }, 300);
            });
        }
    }

// Button click effects for CTA button only
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles for CTA button only
const style = document.createElement('style');
style.textContent = `
    .cta-button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Handle video loading errors
const video = document.querySelector('.hero-video');
const image = document.querySelector('.hero-image');

if (video) {
    video.addEventListener('error', function() {
        // Fallback to background image if video fails to load
        video.style.display = 'none';
        image.style.display = 'block';
    });
    
    video.addEventListener('loadeddata', function() {
        // Video loaded successfully
        image.style.display = 'none';
    });
}

// Try to load video first, fallback to image
window.addEventListener('load', function() {
    if (video && video.videoWidth === 0) {
        // Video failed to load
        video.style.display = 'none';
        image.style.display = 'block';
    }
});

// Performance optimization: Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}