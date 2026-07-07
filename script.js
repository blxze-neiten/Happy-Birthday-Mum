/* ============================================
   HAPPY BIRTHDAY MUM - COMPLETE JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // LOADING SCREEN
    // ============================================
    const loadingScreen = document.getElementById('loading-screen');

    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 2500);

    // ============================================
    // SCROLL PROGRESS INDICATOR
    // ============================================
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    });

    // ============================================
    // CURSOR GLOW EFFECT
    // ============================================
    const cursorGlow = document.getElementById('cursor-glow');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    // Only enable on non-touch devices
    if (!window.matchMedia('(pointer: coarse)').matches) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            cursorGlow.style.left = cursorX + 'px';
            cursorGlow.style.top = cursorY + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
    } else {
        cursorGlow.style.display = 'none';
    }

    // ============================================
    // MOUSE SPARKLE TRAIL
    // ============================================
    let lastSparkle = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkle < 50) return; // Limit sparkle rate
        lastSparkle = now;

        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: radial-gradient(circle, #daa520, #ffd93d);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9997;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            box-shadow: 0 0 10px #daa520, 0 0 20px #ffd93d;
        `;
        document.body.appendChild(sparkle);

        sparkle.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
            { transform: 'translate(-50%, -50%) scale(0) translateY(-20px)', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    });

    // ============================================
    // NAVIGATION
    // ============================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ============================================
    // DARK MODE TOGGLE
    // ============================================
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const toggleIcon = darkModeToggle.querySelector('.toggle-icon');

    // Check saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggleIcon.textContent = '☀️';
    }

    darkModeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            toggleIcon.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggleIcon.textContent = '☀️';
        }
    });

    // ============================================
    // HERO FLOATING DECORATIONS
    // ============================================
    function createFloatingElement(container, content, className, minDuration, maxDuration) {
        const element = document.createElement('div');
        element.className = className;
        element.textContent = content;
        element.style.left = Math.random() * 100 + '%';
        element.style.animationDuration = (Math.random() * (maxDuration - minDuration) + minDuration) + 's';
        element.style.animationDelay = Math.random() * 5 + 's';
        element.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        container.appendChild(element);
    }

    const heartsContainer = document.getElementById('hero-hearts');
    const rosesContainer = document.getElementById('hero-roses');
    const sparklesContainer = document.getElementById('sparkle-particles');
    const balloonsContainer = document.getElementById('balloons');
    const glowContainer = document.getElementById('glowing-lights');

    // Hearts
    for (let i = 0; i < 15; i++) {
        createFloatingElement(heartsContainer, '❤️', 'floating-heart-item', 6, 12);
    }

    // Roses
    for (let i = 0; i < 10; i++) {
        createFloatingElement(rosesContainer, '🌹', 'floating-rose-item', 8, 15);
    }

    // Sparkles
    for (let i = 0; i < 20; i++) {
        createFloatingElement(sparklesContainer, '', 'sparkle-item', 3, 8);
    }

    // Balloons
    const balloonEmojis = ['🎈', '🎈', '🎈', '🎈', '🎈'];
    for (let i = 0; i < 8; i++) {
        createFloatingElement(balloonsContainer, balloonEmojis[i % balloonEmojis.length], 'balloon-item', 10, 18);
    }

    // Glow lights
    for (let i = 0; i < 6; i++) {
        createFloatingElement(glowContainer, '', 'glow-light', 4, 8);
    }

    // ============================================
    // TYPING ANIMATION
    // ============================================
    const typingText = document.getElementById('typing-text');
    const textToType = "To the woman who gave us everything, who loves without condition, and whose heart is the truest home we've ever known...";
    let charIndex = 0;

    function typeText() {
        if (charIndex < textToType.length) {
            typingText.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 50);
        }
    }

    // Start typing after loading screen
    setTimeout(typeText, 3000);

    // ============================================
    // INTERSECTION OBSERVER - SCROLL ANIMATIONS
    // ============================================
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    scrollRevealElements.forEach(el => revealObserver.observe(el));

    // ============================================
    // GALLERY & LIGHTBOX
    // ============================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let currentImageIndex = 0;
    const totalImages = galleryItems.length;
    const imageSources = [
        'images/photo1.jpg',
        'images/photo2.jpg',
        'images/photo3.jpg',
        'images/photo4.png'
    ];

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox(index);
        });
    });

    function openLightbox(index) {
        lightboxImg.src = imageSources[index];
        lightboxCaption.textContent = 'Family Photo ' + (index + 1);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages;
        lightboxImg.src = imageSources[currentImageIndex];
        lightboxCaption.textContent = 'Family Photo ' + (currentImageIndex + 1);
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % totalImages;
        lightboxImg.src = imageSources[currentImageIndex];
        lightboxCaption.textContent = 'Family Photo ' + (currentImageIndex + 1);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    });

    // ============================================
    // BIRTHDAY CAKE - BLOW OUT CANDLES
    // ============================================
    const blowBtn = document.getElementById('blow-candles-btn');
    const flames = document.querySelectorAll('.candle-flame');
    const smokeContainer = document.getElementById('smoke-container');
    const birthdayWish = document.getElementById('birthday-wish');
    let candlesBlown = false;

    blowBtn.addEventListener('click', () => {
        if (candlesBlown) return;
        candlesBlown = true;

        // Blow out flames
        flames.forEach((flame, index) => {
            setTimeout(() => {
                flame.classList.add('blowout');
                createSmoke(flame);
            }, index * 200);
        });

        blowBtn.classList.add('blowout');
        blowBtn.innerHTML = '<span>✨</span> Candles Blown Out!';

        // Show wish after smoke clears
        setTimeout(() => {
            birthdayWish.classList.add('show');
        }, 2000);
    });

    function createSmoke(flame) {
        for (let i = 0; i < 5; i++) {
            const smoke = document.createElement('div');
            smoke.className = 'smoke-particle';
            smoke.style.left = (Math.random() * 20 - 10) + 'px';
            smoke.style.animationDelay = (i * 0.1) + 's';
            smokeContainer.appendChild(smoke);

            setTimeout(() => smoke.remove(), 2000);
        }
    }

    // ============================================
    // SURPRISE BUTTON - FIREWORKS & CONFETTI
    // ============================================
    const surpriseBtn = document.getElementById('surprise-btn');
    const fireworksCanvas = document.getElementById('fireworks-canvas');
    const popupOverlay = document.getElementById('popup-overlay');
    const popupClose = document.getElementById('popup-close');
    const birthdayAudio = document.getElementById('birthday-audio');

    const ctx = fireworksCanvas.getContext('2d');
    let fireworksAnimationId = null;
    let particles = [];
    let fireworks = [];

    function resizeCanvas() {
        fireworksCanvas.width = window.innerWidth;
        fireworksCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Firework {
        constructor(x, targetY, color) {
            this.x = x;
            this.y = fireworksCanvas.height;
            this.targetY = targetY;
            this.color = color;
            this.speed = 8;
            this.angle = -Math.PI / 2;
            this.velocity = {
                x: Math.cos(this.angle) * this.speed,
                y: Math.sin(this.angle) * this.speed
            };
            this.exploded = false;
        }

        update() {
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.velocity.y += 0.2; // gravity

            if (this.y <= this.targetY || this.velocity.y >= 0) {
                this.explode();
            }
        }

        explode() {
            this.exploded = true;
            const particleCount = 50 + Math.random() * 50;
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle(this.x, this.y, this.color));
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 2;
            this.velocity = {
                x: Math.cos(angle) * speed,
                y: Math.sin(angle) * speed
            };
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.01;
            this.gravity = 0.1;
        }

        update() {
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.velocity.y += this.gravity;
            this.velocity.x *= 0.99;
            this.alpha -= this.decay;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.restore();
        }
    }

    const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff8fab', '#daa520', '#ff6b35', '#f4c2d4'];

    function launchFirework() {
        const x = Math.random() * fireworksCanvas.width;
        const targetY = Math.random() * (fireworksCanvas.height * 0.5) + 50;
        const color = colors[Math.floor(Math.random() * colors.length)];
        fireworks.push(new Firework(x, targetY, color));
    }

    function animateFireworks() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

        fireworks = fireworks.filter(fw => {
            if (!fw.exploded) {
                fw.update();
                fw.draw();
            }
            return !fw.exploded;
        });

        particles = particles.filter(p => {
            if (p.alpha > 0) {
                p.update();
                p.draw();
                return true;
            }
            return false;
        });

        fireworksAnimationId = requestAnimationFrame(animateFireworks);
    }

    // Confetti function
    function createConfetti() {
        const confettiCount = 100;
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -20px;
                z-index: 9999;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
                animation-delay: ${Math.random() * 2}s;
            `;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 6000);
        }
    }

    // Floating decorations for surprise
    function createSurpriseDecorations() {
        const decorItems = ['❤️', '🌹', '🎈', '✨', '🎉', '💝', '🌸', '⭐'];
        for (let i = 0; i < 30; i++) {
            const decor = document.createElement('div');
            decor.style.cssText = `
                position: fixed;
                font-size: ${Math.random() * 2 + 1}rem;
                left: ${Math.random() * 100}vw;
                top: -50px;
                z-index: 9998;
                animation: floatDecor ${Math.random() * 5 + 5}s linear forwards;
                animation-delay: ${Math.random() * 3}s;
            `;
            decor.textContent = decorItems[Math.floor(Math.random() * decorItems.length)];
            document.body.appendChild(decor);
            setTimeout(() => decor.remove(), 10000);
        }
    }

    surpriseBtn.addEventListener('click', () => {
        // Start fireworks
        animateFireworks();

        // Launch multiple fireworks
        let fireworkCount = 0;
        const fireworkInterval = setInterval(() => {
            launchFirework();
            fireworkCount++;
            if (fireworkCount >= 20) {
                clearInterval(fireworkInterval);
            }
        }, 300);

        // Confetti
        createConfetti();

        // Floating decorations
        createSurpriseDecorations();

        // Show popup
        setTimeout(() => {
            popupOverlay.classList.add('active');
        }, 1000);

        // Play music
        if (birthdayAudio) {
            birthdayAudio.play().catch(e => console.log('Audio play failed:', e));
            musicIcon.classList.remove('paused');
        }

        // Stop fireworks after 10 seconds
        setTimeout(() => {
            cancelAnimationFrame(fireworksAnimationId);
            ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
            fireworks = [];
            particles = [];
        }, 10000);
    });

    popupClose.addEventListener('click', () => {
        popupOverlay.classList.remove('active');
    });

    popupOverlay.addEventListener('click', (e) => {
        if (e.target === popupOverlay) {
            popupOverlay.classList.remove('active');
        }
    });

    // ============================================
    // MUSIC PLAYER
    // ============================================
    const musicPlay = document.getElementById('music-play');
    const musicPause = document.getElementById('music-pause');
    const musicProgressBar = document.getElementById('music-progress-bar');
    const volumeSlider = document.getElementById('volume-slider');
    const musicIcon = document.querySelector('.music-icon');

    if (birthdayAudio) {
        birthdayAudio.volume = 0.5;

        musicPlay.addEventListener('click', () => {
            birthdayAudio.play().catch(e => console.log('Audio play failed:', e));
            musicIcon.classList.remove('paused');
        });

        musicPause.addEventListener('click', () => {
            birthdayAudio.pause();
            musicIcon.classList.add('paused');
        });

        birthdayAudio.addEventListener('timeupdate', () => {
            const progress = (birthdayAudio.currentTime / birthdayAudio.duration) * 100;
            musicProgressBar.style.width = progress + '%';
        });

        volumeSlider.addEventListener('input', (e) => {
            birthdayAudio.volume = e.target.value / 100;
        });
    }

    // ============================================
    // COUNTDOWN TIMER
    // ============================================
    const countdownDays = document.getElementById('countdown-days');
    const countdownHours = document.getElementById('countdown-hours');
    const countdownMinutes = document.getElementById('countdown-minutes');
    const countdownSeconds = document.getElementById('countdown-seconds');
    const countdownMessage = document.getElementById('countdown-message');

    // Set target date to midnight of the current day (or next birthday)
    const now = new Date();
    const targetDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
    // If midnight has passed, set to next midnight for demo purposes
    if (now > targetDate) {
        targetDate.setDate(targetDate.getDate() + 1);
    }

    // For demo: set countdown to 24 hours from now
    const demoTarget = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    function updateCountdown() {
        const currentTime = new Date();
        const diff = demoTarget - currentTime;

        if (diff <= 0) {
            countdownDays.textContent = '00';
            countdownHours.textContent = '00';
            countdownMinutes.textContent = '00';
            countdownSeconds.textContent = '00';
            countdownMessage.classList.add('show');
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        countdownDays.textContent = String(days).padStart(2, '0');
        countdownHours.textContent = String(hours).padStart(2, '0');
        countdownMinutes.textContent = String(minutes).padStart(2, '0');
        countdownSeconds.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ============================================
    // FOOTER YEAR
    // ============================================
    const footerYear = document.getElementById('footer-year');
    footerYear.textContent = '© ' + new Date().getFullYear() + ' - All Rights Reserved with Love';

    // ============================================
    // FLOATING DECORATIONS (Page-wide)
    // ============================================
    const floatingDecorations = document.getElementById('floating-decorations');
    const decorEmojis = ['❤️', '🌹', '🦋', '🌸', '⭐', '✨', '💫', '🌺'];

    function createPageDecoration() {
        const decor = document.createElement('div');
        decor.className = 'float-decor';
        decor.textContent = decorEmojis[Math.floor(Math.random() * decorEmojis.length)];
        decor.style.left = Math.random() * 100 + 'vw';
        decor.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
        decor.style.animationDuration = (Math.random() * 10 + 10) + 's';
        decor.style.animationDelay = Math.random() * 5 + 's';
        floatingDecorations.appendChild(decor);

        setTimeout(() => {
            if (decor.parentNode) decor.remove();
        }, 25000);
    }

    // Create decorations periodically
    setInterval(createPageDecoration, 3000);

    // Initial decorations
    for (let i = 0; i < 10; i++) {
        setTimeout(createPageDecoration, i * 500);
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // navbar height
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // PARALLAX EFFECT ON HERO
    // ============================================
    const hero = document.querySelector('.hero');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            hero.style.backgroundPositionY = (scrolled * 0.5) + 'px';
        }
    });

    // ============================================
    // PAGE VISIBILITY - PAUSE ANIMATIONS WHEN HIDDEN
    // ============================================
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Pause non-essential animations if needed
        }
    });

    // ============================================
    // INTRODUCTION ANIMATION - STAGGERED ENTRANCE
    // ============================================
    const introItems = document.querySelectorAll('.intro-item');

    const introObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                introItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 150);
                });
                introObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const introContent = document.querySelector('.intro-content');
    if (introContent) introObserver.observe(introContent);

    // Set initial state for intro items
    introItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // ============================================
    // POEM STANZA ANIMATIONS
    // ============================================
    const poemStanzas = document.querySelectorAll('.poem-stanza');

    const poemObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
                poemObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    poemStanzas.forEach(stanza => {
        stanza.style.opacity = '0';
        stanza.style.transform = 'translateY(40px)';
        stanza.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        poemObserver.observe(stanza);
    });

    // ============================================
    // MESSAGE CARDS 3D TILT EFFECT
    // ============================================
    const messageCards = document.querySelectorAll('.message-card');

    messageCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ============================================
    // GALLERY ITEM ZOOM ON HOVER
    // ============================================
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.querySelector('.gallery-img-placeholder').style.transform = 'scale(1.1)';
        });

        item.addEventListener('mouseleave', () => {
            item.querySelector('.gallery-img-placeholder').style.transform = 'scale(1)';
        });
    });

    // ============================================
    // TIMELINE ANIMATION
    // ============================================
    const timelineItems = document.querySelectorAll('.timeline-item');

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        timelineObserver.observe(item);
    });

    // ============================================
    // CANDLE FLICKER RANDOMIZATION
    // ============================================
    const candleFlames = document.querySelectorAll('.flame, .candle-flame');

    candleFlames.forEach(flame => {
        flame.style.animationDelay = (Math.random() * 0.5) + 's';
        flame.style.animationDuration = (0.3 + Math.random() * 0.4) + 's';
    });

    // ============================================
    // BLESSING ITEMS STAGGER ANIMATION
    // ============================================
    const blessingItems = document.querySelectorAll('.blessing-item');

    const blessingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                blessingItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 100);
                });
                blessingObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const prayerBlessings = document.querySelector('.prayer-blessings');
    if (prayerBlessings) {
        blessingItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        blessingObserver.observe(prayerBlessings);
    }

    // ============================================
    // COUNTDOWN NUMBER ANIMATION
    // ============================================
    const countdownNumbers = document.querySelectorAll('.countdown-number');

    countdownNumbers.forEach(num => {
        num.style.transition = 'transform 0.3s ease';
    });

    // Pulse animation on number change
    const originalUpdateCountdown = updateCountdown;
    let lastValues = {};

    // Override update function to add pulse effect
    const countdownIds = ['countdown-days', 'countdown-hours', 'countdown-minutes', 'countdown-seconds'];

    // ============================================
    // PRELOAD IMAGES (if any)
    // ============================================
    function preloadImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            const src = img.getAttribute('src');
            if (src) {
                const preloadImg = new Image();
                preloadImg.src = src;
            }
        });
    }
    preloadImages();

    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================
    document.addEventListener('keydown', (e) => {
        // Space bar to scroll down
        if (e.code === 'Space' && e.target === document.body) {
            e.preventDefault();
            window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
        }
    });

    // ============================================
    // TOUCH SWIPE FOR LIGHTBOX (Mobile)
    // ============================================
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                showNextImage(); // Swipe left -> next
            } else {
                showPrevImage(); // Swipe right -> prev
            }
        }
    }

    // ============================================
    // PERFORMANCE: CLEANUP ANIMATIONS ON UNLOAD
    // ============================================
    window.addEventListener('beforeunload', () => {
        if (fireworksAnimationId) {
            cancelAnimationFrame(fireworksAnimationId);
        }
    });

    // ============================================
    // CONSOLE BIRTHDAY MESSAGE
    // ============================================
    console.log('%c🎉 Happy Birthday Mum! 🎉', 'font-size: 24px; font-weight: bold; color: #d4a373;');
    console.log('%cMade with endless love by Bridget, Cephas, and Godwin ❤️', 'font-size: 14px; color: #8b7355;');
});