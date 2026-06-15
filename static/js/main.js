/* ============================================================
   Portfolio — Premium AI Theme JavaScript
   Features: Particle system, typing animation, 3D tilt,
             scroll reveals, counter animation, navbar effects
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // 0. SPLASH PAGE INTERACTIONS
    // ========================================
    const splashSection = document.getElementById("splash");
    const visitBtn = document.getElementById("visitPortfolioBtn");

    const splashNavbar = document.getElementById("navbar");

    if (splashSection && visitBtn) {
        // Lock body scrolling while splash is active
        document.body.style.overflow = "hidden";

        // Hide splash & show navbar ONLY on button click
        visitBtn.addEventListener("click", (e) => {
            e.preventDefault();

            // Unlock body scrolling
            document.body.style.overflow = "";

            splashSection.classList.add("hidden");

            // Show navbar
            if (splashNavbar) {
                splashNavbar.classList.remove("navbar-hidden");
                splashNavbar.classList.add("navbar-visible");
            }

            // Scroll after a short delay
            const target = document.querySelector("#home");
            if (target) {
                setTimeout(() => {
                    target.scrollIntoView({ behavior: "smooth" });
                }, 150);
            }
        });
    } else {
        // No splash section — ensure navbar is visible
        if (splashNavbar) {
            splashNavbar.classList.remove("navbar-hidden");
            splashNavbar.classList.add("navbar-visible");
        }
    }

    // ========================================
    // 1. MOBILE NAV TOGGLE
    // ========================================
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
            const icon = navToggle.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-times");
            }
        });

        navLinks.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                const icon = navToggle.querySelector("i");
                if (icon) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }
            });
        });
    }

    // ========================================
    // 2. NAVBAR SCROLL EFFECT & ACTIVE LINK
    // ========================================
    const navbar = document.getElementById("navbar");
    const allNavLinks = document.querySelectorAll(".nav-link");

    function updateActiveNavLink() {
        const scrollPos = window.scrollY + 150;
        const sections = document.querySelectorAll("section[id]");

        let currentSection = "";
        sections.forEach((section) => {
            const offsetTop = section.offsetTop;
            const offsetBottom = offsetTop + section.offsetHeight;
            if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
                currentSection = section.getAttribute("id");
            }
        });

        allNavLinks.forEach((link) => {
            link.classList.remove("active");
            const href = link.getAttribute("href");
            if (href === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    }

    if (navbar) {
        window.addEventListener("scroll", () => {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
            updateActiveNavLink();
        });
        // Initial call
        updateActiveNavLink();
    }

    // ========================================
    // 3. CURSOR GLOW FOLLOW
    // ========================================
    const cursorGlow = document.getElementById("cursorGlow");
    if (cursorGlow) {
        document.addEventListener("mousemove", (e) => {
            cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        });
    }

    // ========================================
    // 4. PARTICLE SYSTEM — Premium Constellation Grid
    // ========================================
    const canvas = document.getElementById("particleCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        let animationId;
        let mouse = { x: null, y: null, radius: 150 };

        const colorPalette = [
            { r: 108, g: 99, b: 255 },  // Purple primary
            { r: 130, g: 120, b: 255 },  // Light purple
            { r: 0, g: 180, b: 216 },  // Electric blue
            { r: 0, g: 212, b: 170 },  // Teal
            { r: 150, g: 140, b: 255 },  // Soft purple
        ];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Re-create particles on resize for proper distribution
            if (particles.length > 0) {
                particles.forEach(p => p.reset(true));
            }
        }
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        document.addEventListener("mousemove", (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        document.addEventListener("mouseleave", () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.lightDot = Math.random() < 0.08; // 8% chance to be a bright "light dot"
                this.reset(false);
            }
            reset(fullRandom) {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = this.lightDot
                    ? Math.random() * 2 + 2.5   // Light dots: bigger
                    : Math.random() * 1.6 + 0.6; // Normal: smaller
                this.speedX = (Math.random() - 0.5) * 0.35;
                this.speedY = (Math.random() - 0.5) * 0.35;
                this.opacity = this.lightDot
                    ? Math.random() * 0.4 + 0.5   // Light dots: more visible
                    : Math.random() * 0.3 + 0.15; // Normal: subtle
                this.colorIndex = Math.floor(Math.random() * colorPalette.length);
                const c = colorPalette[this.colorIndex];
                this.color = c;
                // Slight pulse phase
                this.pulsePhase = Math.random() * Math.PI * 2;
                this.pulseSpeed = Math.random() * 0.02 + 0.01;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < -20 || this.x > canvas.width + 20) this.speedX *= -1;
                if (this.y < -20 || this.y > canvas.height + 20) this.speedY *= -1;

                // Wrap instead of bounce for seamless feel
                if (this.x < -20) this.x = canvas.width + 20;
                if (this.x > canvas.width + 20) this.x = -20;
                if (this.y < -20) this.y = canvas.height + 20;
                if (this.y > canvas.height + 20) this.y = -20;

                // Mouse interaction: gentle repulsion + brighter glow
                if (mouse.x !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouse.radius) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        const angle = Math.atan2(dy, dx);
                        this.x -= Math.cos(angle) * force * 2.5;
                        this.y -= Math.sin(angle) * force * 2.5;
                    }
                }

                // Pulse opacity
                this.pulsePhase += this.pulseSpeed;
            }
            draw() {
                const pulse = this.lightDot
                    ? 1
                    : 0.7 + 0.3 * Math.sin(this.pulsePhase);
                const finalOpacity = this.opacity * pulse;

                // Glow for light dots
                if (this.lightDot) {
                    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 4);
                    gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${finalOpacity * 0.4})`);
                    gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
                    ctx.fillStyle = gradient;
                    ctx.fill();
                }

                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${finalOpacity})`;
                ctx.fill();

                // Extra bright core for light dots
                if (this.lightDot) {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size * 0.4, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 255, 255, ${finalOpacity * 0.6})`;
                    ctx.fill();
                }
            }
        }

        // More particles — constellation feel
        const particleCount = Math.min(Math.floor(window.innerWidth * 0.08), 150);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function connectParticles() {
            const connectionDistance = Math.min(window.innerWidth, window.innerHeight) * 0.2; // ~240px on 1200px screen

            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    const dx = particles[a].x - particles[b].x;
                    const dy = particles[a].y - particles[b].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < connectionDistance) {
                        const ratio = 1 - dist / connectionDistance;
                        const opacity = ratio * 0.08; // Subtle lines

                        // Average color between the two particles
                        const c1 = particles[a].color;
                        const c2 = particles[b].color;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.strokeStyle = `rgba(${Math.round((c1.r + c2.r) / 2)}, ${Math.round((c1.g + c2.g) / 2)}, ${Math.round((c1.b + c2.b) / 2)}, ${opacity})`;
                        ctx.lineWidth = ratio * 0.6;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => {
                p.update();
                p.draw();
            });
            connectParticles();
            animationId = requestAnimationFrame(animateParticles);
        }

        animateParticles();

        window.addEventListener("beforeunload", () => {
            if (animationId) cancelAnimationFrame(animationId);
        });
    }

    // ========================================
    // 5. TYPING ANIMATION
    // ========================================
    const typingElement = document.getElementById("typingText");
    if (typingElement) {
        const words = JSON.parse(typingElement.getAttribute("data-words") || "[]");
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 80;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 80;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400;
            }

            setTimeout(typeEffect, typeSpeed);
        }

        typeEffect();
    }

    // ========================================
    // 6. COUNTER ANIMATION
    // ========================================
    function animateCounter(el) {
        const target = parseInt(el.getAttribute("data-target"), 10);
        const suffix = el.getAttribute("data-suffix") || "";
        let current = 0;
        const increment = Math.ceil(target / 80);
        const stepTime = Math.floor(2000 / 80);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = current + suffix;
        }, stepTime);
    }

    const statNumbers = document.querySelectorAll(".stat-number");
    if (statNumbers.length > 0 && "IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        counterObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        statNumbers.forEach((el) => counterObserver.observe(el));
    }

    // Dashboard impact number counters
    const impactNumbers = document.querySelectorAll(".impact-number");
    if (impactNumbers.length > 0 && "IntersectionObserver" in window) {
        const impactObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        impactObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        impactNumbers.forEach((el) => impactObserver.observe(el));
    }

    // ========================================
    // 7. SCROLL REVEAL
    // ========================================
    const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    if (revealElements.length > 0 && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
        );

        revealElements.forEach((el) => revealObserver.observe(el));
    }

    // ========================================
    // 8. 3D TILT ON PROJECT CARDS
    // ========================================
    const tiltCards = document.querySelectorAll(".project-card");
    tiltCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -6;
            const rotateY = (x - centerX) / centerX * 6;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        });
    });

    // ========================================
    // 9. PROJECT FILTER
    // ========================================
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    if (filterBtns.length > 0) {
        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const filter = btn.getAttribute("data-filter");

                projectCards.forEach((card) => {
                    if (filter === "all") {
                        card.style.display = "block";
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    } else {
                        const category = card.getAttribute("data-category");
                        if (category === filter) {
                            card.style.display = "block";
                            card.style.opacity = "1";
                            card.style.transform = "scale(1)";
                        } else {
                            card.style.opacity = "0";
                            card.style.transform = "scale(0.95)";
                            setTimeout(() => {
                                card.style.display = "none";
                            }, 300);
                        }
                    }
                });
            });
        });
    }

    // ========================================
    // 10. SKILL BAR ANIMATION
    // ========================================
    const skillFills = document.querySelectorAll(".skill-fill");
    if (skillFills.length > 0 && "IntersectionObserver" in window) {
        const skillObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const w = el.getAttribute("data-width") || "0%";
                        el.style.width = w;
                        skillObserver.unobserve(el);
                    }
                });
            },
            { threshold: 0.3 }
        );

        skillFills.forEach((bar) => skillObserver.observe(bar));
    }

    // ========================================
    // 11. FLASH AUTO-DISMISS
    // ========================================
    document.querySelectorAll(".flash").forEach((flash) => {
        setTimeout(() => {
            flash.style.opacity = "0";
            flash.style.transition = "opacity 0.4s ease";
            setTimeout(() => flash.remove(), 400);
        }, 5000);
    });

    // ========================================
    // 12. SMOOTH SCROLL FOR ANCHORS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const target = document.querySelector(anchor.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // ========================================
    // 13. PREVENT REPEATED ANIMATIONS ON RESIZE
    // ========================================
    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Re-trigger scroll reveals on resize
            if (revealElements.length > 0 && "IntersectionObserver" in window) {
                revealElements.forEach((el) => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        el.classList.add("visible");
                    }
                });
            }
        }, 250);
    });
});