document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js');
    
    // 1. ANIMASI PARTIKEL LATAR BELAKANG BERGERAK
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 4 + 1.5;
            this.speedX = (Math.random() - 0.5) * 0.8;
            this.speedY = (Math.random() - 0.5) * 0.8;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = 'rgba(37, 99, 235, 0.25)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        const count = Math.min(55, Math.floor(window.innerWidth / 25));
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            // Hubungkan titik terdekat dengan garis biru tipis
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 130) {
                    ctx.strokeStyle = `rgba(59, 130, 246, ${0.18 - dist / 750})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    initParticles();
    animateParticles();

    // 2. EFEK MENGETIK (TYPING EFFECT) DI HOME
    const roles = ['Web Developer', 'Soft Spoken', 'Santri'];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    const typingEl = document.getElementById('typing-text');

    function typeEffect() {
        const currentRole = roles[roleIdx];
        typingEl.textContent = currentRole.substring(0, charIdx);

        if (!isDeleting && charIdx < currentRole.length) {
            charIdx++;
            setTimeout(typeEffect, 100);
        } else if (isDeleting && charIdx > 0) {
            charIdx--;
            setTimeout(typeEffect, 50);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(typeEffect, isDeleting ? 1400 : 400);
        }
    }
    typeEffect();

    // 3. SMOOTH SCROLL REVEAL & PROGRESS BAR SKILLS
    const revealElements = document.querySelectorAll('.reveal');
    const progressBars = document.querySelectorAll('.progress-fill');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add('active');

                // Jalankan animasi progress bar saat kartu skill terlihat.
                const bar = entry.target.querySelector('.progress-fill');
                if (bar) bar.style.width = bar.getAttribute('data-width');

                // Reveal hanya sekali agar scrolling kembali ke atas tetap ringan.
                currentObserver.unobserve(entry.target);
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -55px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    } else {
        // Fallback untuk browser lama: tampilkan semua konten.
        revealElements.forEach(el => el.classList.add('active'));
    }

    // 4. NAVBAR SCROLL & MENU MOBILE
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Efek background navbar saat discroll
        navbar.classList.toggle('scrolled', window.scrollY > 40);

        // Highlight menu aktif sesuai posisi scroll
        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 150;
            if (window.scrollY >= top) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('show'));
    });

    // 5. FILTER GALLERY
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });


    // 5.5 INTERAKSI 3D PADA FOTO HOME (MENGIKUTI GERAKAN MOUSE)
    const heroVisual = document.getElementById('hero-visual');
    if (heroVisual && window.matchMedia('(pointer: fine)').matches) {
        heroVisual.addEventListener('pointermove', (event) => {
            const rect = heroVisual.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            heroVisual.style.setProperty('--tilt-y', `${x * 9}deg`);
            heroVisual.style.setProperty('--tilt-x', `${-y * 8}deg`);
        });
        heroVisual.addEventListener('pointerleave', () => {
            heroVisual.style.setProperty('--tilt-x', '0deg');
            heroVisual.style.setProperty('--tilt-y', '0deg');
        });
    }

    // 5.6 INFINITE GALLERY CAROUSEL — AUTO SCROLL + DRAG / SWIPE
    const gallery = document.querySelector('.gallery-carousel');
    const galleryTrack = document.getElementById('gallery-track');
    if (gallery && galleryTrack && galleryTrack.children.length) {
        const originalCards = Array.from(galleryTrack.children);
        originalCards.forEach(card => galleryTrack.appendChild(card.cloneNode(true)));
        let galleryOffset = 0;
        let halfWidth = 0;
        let lastFrame = 0;
        let isDragging = false;
        let isHovering = false;
        let dragStartX = 0;
        let dragStartOffset = 0;
        const speed = 34;
        const measureGallery = () => { halfWidth = galleryTrack.scrollWidth / 2; };
        measureGallery();
        window.addEventListener('resize', measureGallery);
        const wrapOffset = () => {
            if (halfWidth > 0) galleryOffset = ((galleryOffset % halfWidth) + halfWidth) % halfWidth;
        };
        const renderGallery = () => {
            galleryTrack.style.transform = `translate3d(${-galleryOffset}px, 0, 0)`;
        };
        const animateGallery = (timestamp) => {
            if (!lastFrame) lastFrame = timestamp;
            const delta = Math.min((timestamp - lastFrame) / 1000, 0.04);
            lastFrame = timestamp;
            if (!isDragging && !isHovering && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                galleryOffset += speed * delta;
                wrapOffset();
                renderGallery();
            }
            requestAnimationFrame(animateGallery);
        };
        gallery.addEventListener('pointerenter', () => { isHovering = true; });
        gallery.addEventListener('pointerleave', () => { isHovering = false; });
        gallery.addEventListener('pointerdown', (event) => {
            isDragging = true;
            dragStartX = event.clientX;
            dragStartOffset = galleryOffset;
            gallery.classList.add('is-dragging');
            gallery.setPointerCapture(event.pointerId);
        });
        gallery.addEventListener('pointermove', (event) => {
            if (!isDragging) return;
            galleryOffset = dragStartOffset - (event.clientX - dragStartX);
            wrapOffset();
            renderGallery();
        });
        const stopDragging = () => {
            if (!isDragging) return;
            isDragging = false;
            gallery.classList.remove('is-dragging');
        };
        gallery.addEventListener('pointerup', stopDragging);
        gallery.addEventListener('pointercancel', stopDragging);
        requestAnimationFrame(animateGallery);
    }

    // 6. SIMULASI KIRIM FORM CONTACT
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        formStatus.textContent = `Terima kasih ${name}! Pesan kamu berhasil terkirim.`;
        contactForm.reset();
        setTimeout(() => formStatus.textContent = '', 5000);
    });
});







document.addEventListener("DOMContentLoaded", () => {

    const gallery = document.querySelector(".gallery");
    const lightbox = document.getElementById("lightbox");
    const preview = document.getElementById("lightboxImage");
    const caption = document.getElementById("lightboxCaption");

    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    if (!gallery || !lightbox || !preview) return;

    let currentIndex = 0;
    let galleryImages = [];

    function getImages() {
        return [...gallery.querySelectorAll("img")]
            .filter(img => img.complete && img.naturalWidth > 0);
    }

    function openImage(index) {
        galleryImages = getImages();

        if (!galleryImages.length) return;

        currentIndex = (index + galleryImages.length)
            % galleryImages.length;

        const img = galleryImages[currentIndex];

        preview.src = img.currentSrc || img.src;
        caption.textContent = img.alt || "Gallery Dihyah";

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeImage() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    function nextImage() {
        openImage(currentIndex + 1);
    }

    function prevImage() {
        openImage(currentIndex - 1);
    }

    // Klik foto untuk zoom
    gallery.addEventListener("click", (e) => {
        const img = e.target.closest("img");

        if (!img) return;

        const images = getImages();
        const index = images.indexOf(img);

        if (index !== -1) {
            openImage(index);
        }
    });

    // Tombol navigasi
    closeBtn?.addEventListener("click", closeImage);
    nextBtn?.addEventListener("click", nextImage);
    prevBtn?.addEventListener("click", prevImage);

    // Klik background untuk menutup
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeImage();
    });

    // Keyboard
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;

        if (e.key === "Escape") closeImage();
        if (e.key === "ArrowRight") nextImage();
        if (e.key === "ArrowLeft") prevImage();
    });

    // Swipe foto di HP
    let touchStartX = 0;

    preview.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    preview.addEventListener("touchend", (e) => {
        const difference =
            e.changedTouches[0].screenX - touchStartX;

        if (Math.abs(difference) > 60) {
            difference < 0 ? nextImage() : prevImage();
        }
    }, { passive: true });

});








// Preloader Counter 0% - 100% + Split Curtain Reveal
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const percentEl = document.getElementById('load-percent');
    const statusEl = document.getElementById('load-status');
    if (!preloader) return;

    const PRELOADER_KEY = 'dihyah_preloader_shown';

    const skipPreloaderImmediately = () => {
        preloader.remove();
        document.body.style.overflow = '';
    };

    // Jika sudah pernah tampil di sesi ini (misal saat kembali dari halaman projects)
    if (sessionStorage.getItem(PRELOADER_KEY) === 'true') {
        skipPreloaderImmediately();
        return;
    }

    if (!percentEl || !statusEl) {
        skipPreloaderImmediately();
        return;
    }

    sessionStorage.setItem(PRELOADER_KEY, 'true');

    let progress = 0;
    document.body.style.overflow = 'hidden';

    const timer = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 4;
        if (progress > 100) progress = 100;

        percentEl.textContent = progress;

        if (progress < 40) {
            statusEl.textContent = 'Menyiapkan aset...';
        } else if (progress < 80) {
            statusEl.textContent = 'Merender animasi...';
        } else if (progress < 100) {
            statusEl.textContent = 'Hampir selesai...';
        } else {
            statusEl.textContent = 'Selamat datang!';
            clearInterval(timer);

            setTimeout(() => {
                preloader.classList.add('is-done');
                document.body.style.overflow = '';
                setTimeout(() => preloader.remove(), 900);
            }, 250);
        }
    }, 65);
});

// Antisipasi jika browser mengembalikan halaman dari bfcache (tombol Back)
window.addEventListener('pageshow', (event) => {
    const preloader = document.getElementById('preloader');
    if (event.persisted && preloader) {
        preloader.remove();
        document.body.style.overflow = '';
    }
});




gallery.style.touchAction = 'pan-y';

        gallery.addEventListener('pointerdown', (event) => {
            isDragging = true;
            dragStartX = event.clientX;
            dragStartOffset = galleryOffset;
            gallery.classList.add('is-dragging');
            gallery.style.touchAction = 'none';
        });

        gallery.addEventListener('pointermove', (event) => {
            if (!isDragging) return;
            galleryOffset = dragStartOffset - (event.clientX - dragStartX);
            wrapOffset();
            renderGallery();
        });

        const stopDragging = () => {
            if (!isDragging) return;
            isDragging = false;
            gallery.classList.remove('is-dragging');
            gallery.style.touchAction = 'pan-y';
        };

        gallery.addEventListener('pointerup', stopDragging);
        gallery.addEventListener('pointercancel', stopDragging);