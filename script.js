/* ===================================
   Wedding Invitation - JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollReveal();
    initCountdown();
    initGallery();
    initCopyButtons();
});

/* ===================================
   Floating Particles
   =================================== */
function initParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 15;
    const colors = [
        'rgba(201, 169, 110, 0.4)',  // gold
        'rgba(212, 165, 165, 0.4)',  // rose
        'rgba(230, 213, 184, 0.5)',  // cream
        'rgba(255, 255, 255, 0.3)',  // white
    ];

    for (let i = 0; i < particleCount; i++) {
        createParticle(container, colors);
    }

    // Continuously add new particles
    setInterval(() => {
        if (container.children.length < 20) {
            createParticle(container, colors);
        }
    }, 3000);
}

function createParticle(container, colors) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 8 + 4;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        background: ${color};
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        box-shadow: 0 0 ${size * 2}px ${color};
    `;

    container.appendChild(particle);

    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, (duration + delay) * 1000);
}

/* ===================================
   Scroll Reveal
   =================================== */
function initScrollReveal() {
    const elements = document.querySelectorAll('.scroll-reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the reveal slightly
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

/* ===================================
   Countdown Timer
   =================================== */
function initCountdown() {
    // Wedding date: 2026-03-28 12:00:00 KST (UTC+9)
    const weddingDate = new Date('2026-03-28T12:00:00+09:00').getTime();

    // Calculate the total duration for the progress bar (from now to wedding)
    const startDate = new Date().getTime();
    const totalDuration = weddingDate - startDate;

    function updateCountdown() {
        const now = new Date().getTime();
        const remaining = weddingDate - now;

        if (remaining <= 0) {
            // Wedding day!
            document.getElementById('cd-days').textContent = '0';
            document.getElementById('cd-hours').textContent = '0';
            document.getElementById('cd-minutes').textContent = '0';
            document.getElementById('cd-seconds').textContent = '0';
            document.getElementById('progress-bar').style.width = '100%';
            return;
        }

        const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

        // Animate number changes
        updateNumber('cd-days', days);
        updateNumber('cd-hours', hours);
        updateNumber('cd-minutes', minutes);
        updateNumber('cd-seconds', seconds);

        // Update progress bar
        const elapsed = now - (weddingDate - totalDuration);
        const progress = Math.min((elapsed / totalDuration) * 100, 100);
        document.getElementById('progress-bar').style.width = progress + '%';
    }

    function updateNumber(id, value) {
        const el = document.getElementById(id);
        const formatted = String(value).padStart(id === 'cd-days' ? 1 : 2, '0');

        if (el.textContent !== formatted) {
            el.classList.add('flip');
            setTimeout(() => {
                el.textContent = formatted;
                el.classList.remove('flip');
            }, 300);
        }
    }

    // Initial update
    updateCountdown();

    // Update every second
    setInterval(updateCountdown, 1000);
}

/* ===================================
   Gallery & Lightbox
   =================================== */
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* ===================================
   Copy Account Number
   =================================== */
function initCopyButtons() {
    const copyBtns = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast');

    copyBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            const accountNumber = btn.dataset.account;

            try {
                await navigator.clipboard.writeText(accountNumber);
                showToast('계좌번호가 복사되었습니다.');
            } catch (err) {
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = accountNumber;
                textarea.style.position = 'fixed';
                textarea.style.left = '-9999px';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showToast('계좌번호가 복사되었습니다.');
            }
        });
    });

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }
}
