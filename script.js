/* ==========================================
   PRAGATI BIRTHDAY WEBSITE - JAVASCRIPT
   Animations, Interactions & Magic ✨
   ========================================== */

// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        preloader.classList.add('hidden');
        
        // Start entrance animations after preloader
        setTimeout(() => {
            launchConfetti();
            startFloatingHearts();
            startSparkles();
        }, 300);
    }, 2500);
});

// ===== CONFETTI SYSTEM =====
function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiColors = [
        '#FF6BA6', '#FFB6D9', '#C39BD3', '#FFDAB9', 
        '#FF7979', '#FFD700', '#E8DAEF', '#FF9A9E',
        '#FECFEF', '#D7BDE2', '#FF69B4', '#FFB347'
    ];
    
    const confettiPieces = [];
    const numConfetti = isMobile ? 80 : 150;
    
    class Confetti {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 8 + 4;
            this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            this.speedY = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
            this.opacity = Math.random() * 0.5 + 0.5;
            this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
            this.wobble = Math.random() * 10;
            this.wobbleSpeed = Math.random() * 0.1;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.wobble) * 0.5;
            this.rotation += this.rotationSpeed;
            this.wobble += this.wobbleSpeed;
            
            if (this.y > canvas.height + 20) {
                this.reset();
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            
            if (this.shape === 'rect') {
                ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }
            
            ctx.restore();
        }
    }
    
    for (let i = 0; i < numConfetti; i++) {
        confettiPieces.push(new Confetti());
    }
    
    let confettiDuration = 0;
    const maxDuration = 500; // ~8 seconds
    
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiPieces.forEach(piece => {
            piece.update();
            piece.draw();
        });
        
        confettiDuration++;
        
        if (confettiDuration < maxDuration) {
            requestAnimationFrame(animateConfetti);
        } else {
            // Fade out remaining confetti
            fadeOutConfetti();
        }
    }
    
    function fadeOutConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let stillVisible = false;
        confettiPieces.forEach(piece => {
            piece.opacity -= 0.02;
            if (piece.opacity > 0) {
                piece.update();
                piece.draw();
                stillVisible = true;
            }
        });
        
        if (stillVisible) {
            requestAnimationFrame(fadeOutConfetti);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    animateConfetti();
    
    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===== DETECT MOBILE =====
const isMobile = window.innerWidth <= 768;

// ===== FLOATING HEARTS =====
function startFloatingHearts() {
    const container = document.getElementById('floating-hearts');
    const hearts = ['💖', '💕', '💗', '💝', '🩷', '♡', '❤️', '🌸', '✿', '🎀'];
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * (isMobile ? 1 : 1.5) + 0.8) + 'rem';
        heart.style.animationDuration = (Math.random() * 8 + 6) + 's';
        
        container.appendChild(heart);
        
        // Remove heart after animation ends
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 14000);
    }
    
    // Create hearts less frequently on mobile for performance
    const heartInterval = isMobile ? 1500 : 800;
    setInterval(createHeart, heartInterval);
    
    // Create initial batch
    const initialBatch = isMobile ? 3 : 5;
    for (let i = 0; i < initialBatch; i++) {
        setTimeout(createHeart, i * 200);
    }
}

// ===== SPARKLES ON MOUSE MOVE (Desktop only) =====
function startSparkles() {
    if (isMobile) return; // Skip sparkles on mobile for better performance
    
    const container = document.getElementById('sparkles');
    
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.85) { // Only create sparkle 15% of the time
            createSparkle(e.clientX, e.clientY, container);
        }
    });
    
    // Touch support
    document.addEventListener('touchmove', (e) => {
        if (Math.random() > 0.7) {
            const touch = e.touches[0];
            createSparkle(touch.clientX, touch.clientY, container);
        }
    });
}

function createSparkle(x, y, container) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    
    const offsetX = (Math.random() - 0.5) * 30;
    const offsetY = (Math.random() - 0.5) * 30;
    
    sparkle.style.left = (x + offsetX) + 'px';
    sparkle.style.top = (y + offsetY) + 'px';
    sparkle.style.width = (Math.random() * 6 + 3) + 'px';
    sparkle.style.height = sparkle.style.width;
    
    const colors = ['#FFD700', '#FF6BA6', '#C39BD3', '#FF7979', '#FFB6D9'];
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    container.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 2000);
}

// ===== SCROLL REVEAL =====
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== PARALLAX EFFECT ON SHAPES =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.03;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== GALLERY LIGHTBOX =====
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImageIndex = 0;
const galleryImages = [];

galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const caption = item.getAttribute('data-caption');
    galleryImages.push({ src: img.src, caption: caption });
    
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox(index);
    });
});

function openLightbox(index) {
    lightboxImg.src = galleryImages[index].src;
    lightboxCaption.textContent = galleryImages[index].caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxCaption.textContent = galleryImages[currentImageIndex].caption;
    lightboxImg.style.animation = 'none';
    lightboxImg.offsetHeight; // Trigger reflow
    lightboxImg.style.animation = 'lightboxZoom 0.4s ease';
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxCaption.textContent = galleryImages[currentImageIndex].caption;
    lightboxImg.style.animation = 'none';
    lightboxImg.offsetHeight;
    lightboxImg.style.animation = 'lightboxZoom 0.4s ease';
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', prevImage);
lightboxNext.addEventListener('click', nextImage);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// ===== MUSIC TOGGLE =====
const musicBtn = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
    } else {
        bgMusic.play().catch(() => {
            console.log('Audio playback requires user interaction');
        });
        musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// ===== SURPRISE BUTTON - MEGA CONFETTI =====
const surpriseBtn = document.getElementById('surprise-btn');

surpriseBtn.addEventListener('click', () => {
    // Launch mega confetti
    launchConfetti();
    
    // Create explosion of hearts
    const container = document.getElementById('floating-hearts');
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            const emojis = ['💖', '💕', '💗', '💝', '🎂', '🎉', '🎊', '🥳', '🎈', '🌟', '⭐', '✨', '🎁'];
            heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 2 + 1.5) + 'rem';
            heart.style.animationDuration = (Math.random() * 5 + 4) + 's';
            container.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) heart.parentNode.removeChild(heart);
            }, 9000);
        }, i * 80);
    }
    
    // Button reaction
    surpriseBtn.textContent = '🎉 HAPPY BIRTHDAY PRAGATI! 🎉';
    surpriseBtn.style.background = 'linear-gradient(135deg, #FFD700, #FF6BA6, #C39BD3, #FFD700)';
    surpriseBtn.style.backgroundSize = '300% 300%';
    surpriseBtn.style.animation = 'gradientShift 2s ease infinite';
    
    // Add the gradient animation
    if (!document.getElementById('dynamic-styles')) {
        const style = document.createElement('style');
        style.id = 'dynamic-styles';
        style.textContent = `
            @keyframes gradientShift {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            
            @keyframes superBounce {
                0%, 100% { transform: scale(1); }
                25% { transform: scale(1.1) rotate(-3deg); }
                50% { transform: scale(1.15) rotate(3deg); }
                75% { transform: scale(1.1) rotate(-2deg); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Shake screen gently
    document.body.style.animation = 'none';
    document.body.offsetHeight;
    document.body.style.animation = '';
    
    setTimeout(() => {
        surpriseBtn.innerHTML = '<span>🎁</span> Click Again! <span>🎁</span>';
        surpriseBtn.style.background = '';
        surpriseBtn.style.backgroundSize = '';
        surpriseBtn.style.animation = '';
    }, 4000);
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===== TILT EFFECT ON CARDS (Desktop) =====
if (window.matchMedia('(min-width: 768px)').matches) {
    const cards = document.querySelectorAll('.reason-card, .timeline-content');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ===== TYPING EFFECT FOR WISH TEXT (optional enhancement) =====
function typeWriter(element, text, speed = 30) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ===== INTERSECTION OBSERVER FOR PERFORMANCE =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    sectionObserver.observe(section);
});

// ===== EASTER EGG: KONAMI CODE =====
let konamiSequence = [];
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiSequence.push(e.key);
    konamiSequence = konamiSequence.slice(-10);
    
    if (konamiSequence.join(',') === konamiCode.join(',')) {
        // Secret rainbow mode!
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        if (!document.getElementById('rainbow-style')) {
            const style = document.createElement('style');
            style.id = 'rainbow-style';
            style.textContent = `
                @keyframes rainbow {
                    0% { filter: hue-rotate(0deg); }
                    100% { filter: hue-rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// ===== CONSOLE EASTER EGG =====
console.log('%c💖 Happy Birthday Pragati! 💖', 
    'font-size: 24px; color: #FF6BA6; font-family: cursive; font-weight: bold;');
console.log('%cMade with love for the bestest friend ever ✨', 
    'font-size: 14px; color: #C39BD3; font-family: sans-serif;');
