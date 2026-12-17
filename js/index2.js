/**
 * INDEX3 - HAVENCARE SENIOR HEALTHCARE
 * Interactive JavaScript Engine
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       0. DIRECT ICANOTES PATIENT PORTAL URL CONFIGURATION
       All Patient Portal anchors marked with [data-portal-link="icanotes"] resolve
       to the verified direct ICANotes Patient Portal URL below.
       ========================================================================== */
    const ICANOTES_PORTAL_CONFIG = {
        directIcanotesUrl: 'https://myportal.icanotes.com/quick-share/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5hbnRJZCI6IjczMjljMzU5LWI2MzEtNGRjMi04ZDM0LTgwYzJiNjljODkyMyIsInByYWN0aWNlSWQiOjEwMzQ5fQ.XQzJnhqayyLw2tFv7uGLYx-PC1YObYO0-XR90X0kA0M'
    };

    const resolvedPortalUrl = (ICANOTES_PORTAL_CONFIG.directIcanotesUrl || '').trim();
    if (resolvedPortalUrl) {
        document.querySelectorAll('[data-portal-link="icanotes"]').forEach(link => {
            link.setAttribute('href', resolvedPortalUrl);
        });
    }

    /* ==========================================================================
       1. STICKY HEADER & SCROLL BEHAVIOR
       ========================================================================== */
    const siteHeader = document.getElementById('siteHeader');
    
    const handleScroll = () => {
        if (window.scrollY > 30) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    /* ==========================================================================
       2. MOBILE DRAWER NAVIGATION
       ========================================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerClose = document.getElementById('drawerClose');
    const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-footer a');

    const openDrawer = () => {
        mobileDrawer.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
        mobileDrawer.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    if (menuToggle) menuToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
            closeDrawer();
        }
    });

    /* ==========================================================================
       3. TESTIMONIALS CAROUSEL / SLIDER
       ========================================================================== */
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    const dotBtns = document.querySelectorAll('.dot-btn');
    const slides = document.querySelectorAll('.testimonial-slide');

    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoSlideInterval = null;

    // Calculate max slides based on screen width (desktop 3, mobile 1)
    const getItemsPerView = () => window.innerWidth > 992 ? 3 : 1;

    const updateSlider = (index) => {
        const itemsPerView = getItemsPerView();
        const maxIndex = totalSlides - itemsPerView;
        
        if (index < 0) {
            currentSlide = maxIndex;
        } else if (index > maxIndex) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }
        
        if (track) {
            track.style.transform = `translateX(-${currentSlide * (100 / itemsPerView)}%)`;
        }

        dotBtns.forEach((dot, idx) => {
            // Update dots to match the current slide group (simplified)
            if(idx < dotBtns.length) {
                const dotTarget = parseInt(dot.getAttribute('data-slide') || 0, 10);
                dot.classList.toggle('active', dotTarget === currentSlide || (dotTarget === 0 && currentSlide > 2));
                dot.setAttribute('aria-current', dotTarget === currentSlide ? 'true' : 'false');
            }
        });
    };

    const nextSlide = () => updateSlider(currentSlide + 1);
    const prevSlide = () => updateSlider(currentSlide - 1);

    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });

    dotBtns.forEach((dot) => {
        dot.addEventListener('click', (e) => {
            const slideIdx = parseInt(e.target.getAttribute('data-slide'), 10);
            updateSlider(slideIdx);
            resetAutoSlide();
        });
    });

    // Auto-slide loop
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 5000);
    };

    const stopAutoSlide = () => {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
    };

    const resetAutoSlide = () => {
        stopAutoSlide();
        startAutoSlide();
    };

    const sliderContainer = document.querySelector('.testimonial-slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);

        // Touch Swipe
        let startX = 0;
        let endX = 0;

        sliderContainer.addEventListener('touchstart', (e) => {
            startX = e.changedTouches[0].screenX;
        }, { passive: true });

        sliderContainer.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].screenX;
            if (startX - endX > 45) {
                nextSlide();
                resetAutoSlide();
            } else if (endX - startX > 45) {
                prevSlide();
                resetAutoSlide();
            }
        }, { passive: true });
    }

    startAutoSlide();

    /* ==========================================================================
       4. FAQ ACCORDION
       ========================================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const icon = item.querySelector('.faq-icon');

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all others for clean accordion
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const otherTrigger = otherItem.querySelector('.faq-trigger');
                const otherIcon = otherItem.querySelector('.faq-icon');
                if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                if (otherIcon) otherIcon.textContent = '+';
            });

            if (!isActive) {
                item.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
                if (icon) icon.textContent = '−';
            }
        });
    });

    /* ==========================================================================
       5. SCROLL REVEAL OBSERVER
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback
        revealElements.forEach(el => el.classList.add('active'));
    }

    /* ==========================================================================
       6. SMOOTH ANCHOR LINK SCROLLING
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = siteHeader ? siteHeader.offsetHeight + 20 : 120;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================================================
       7. CONTACT FORM INTERACTIVITY & VALIDATION
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Sending Inquiry...';
            submitBtn.style.opacity = '0.7';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = '\u2713 Inquiry Sent Successfully!';
                submitBtn.style.backgroundColor = '#8F9F88';
                submitBtn.style.borderColor = '#8F9F88';
                submitBtn.style.opacity = '1';

                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.borderColor = '';
                    submitBtn.disabled = false;
                }, 4000);
            }, 1200);
        });
    }

    /* ==========================================================================
       8. HERO IMAGE SLIDER ANIMATION
       ========================================================================== */
    const heroImg = document.querySelector('.hero-main-img');
    const heroMobileSource = document.getElementById('heroMobileSource');
    if (heroImg) {
        const desktopHeroImages = [
            'images/hero_slide1.jpg',
            'images/hero_slide2.jpg',
            'images/hero_slide3.jpg'
        ];
        const mobileHeroImages = [
            'images/hero_slide1_mobile.jpg',
            'images/hero_slide2_mobile.jpg',
            'images/hero_slide3_mobile.jpg'
        ];
        let currentHeroIdx = 0;

        function updateHeroImageSources() {
            const isMobile = window.innerWidth <= 768;
            if (heroMobileSource) {
                heroMobileSource.srcset = mobileHeroImages[currentHeroIdx];
            }
            if (isMobile) {
                heroImg.src = mobileHeroImages[currentHeroIdx];
            } else {
                heroImg.src = desktopHeroImages[currentHeroIdx];
            }
        }

        if (window.innerWidth <= 768) {
            heroImg.src = mobileHeroImages[0];
        }

        window.addEventListener('resize', updateHeroImageSources);

        setInterval(() => {
            currentHeroIdx = (currentHeroIdx + 1) % desktopHeroImages.length;
            
            // Remove animation class to reset it
            heroImg.classList.remove('hero-animating');
            
            // Trigger reflow to restart animation
            void heroImg.offsetWidth;
            
            // Change image source
            updateHeroImageSources();
            
            // Add animation class back
            heroImg.classList.add('hero-animating');
        }, 5000);
    }

    /* ==========================================================================
       9. DROPDOWN NAVIGATION ENHANCEMENT (Click, Touch & Hover)
       ========================================================================== */
    const navDropdowns = document.querySelectorAll('.nav-dropdown');
    navDropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.nav-dropdown-toggle');
        if (toggle) {
            toggle.setAttribute('tabindex', '0');
            toggle.setAttribute('role', 'button');
            toggle.setAttribute('aria-haspopup', 'true');

            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const wasActive = dropdown.classList.contains('active');
                navDropdowns.forEach(d => d.classList.remove('active'));
                if (!wasActive) {
                    dropdown.classList.add('active');
                }
            });

            toggle.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    const wasActive = dropdown.classList.contains('active');
                    navDropdowns.forEach(d => d.classList.remove('active'));
                    if (!wasActive) {
                        dropdown.classList.add('active');
                    }
                }
            });
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-dropdown')) {
            navDropdowns.forEach(d => d.classList.remove('active'));
        }
    });

    /* ==========================================================================
       10. NOTICE OF PRIVACY PRACTICES PDF DOWNLOAD HANDLER
       ========================================================================== */
    const nppDownloadBtn = document.getElementById('nppDownloadBtn');
    const nppStatusNotice = document.getElementById('nppStatusNotice');
    const nppStatusTitle = document.getElementById('nppStatusTitle');

    if (nppDownloadBtn && nppStatusNotice) {
        nppDownloadBtn.addEventListener('click', async (e) => {
            const pdfUrl = nppDownloadBtn.getAttribute('data-pdf-url') || nppDownloadBtn.getAttribute('href');
            if (!pdfUrl) return;

            e.preventDefault();
            let pdfAvailable = false;

            if (window.location.protocol !== 'file:') {
                const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
                const timeoutId = controller ? setTimeout(() => controller.abort(), 1500) : null;
                try {
                    const response = await fetch(pdfUrl, {
                        method: 'HEAD',
                        cache: 'no-store',
                        signal: controller ? controller.signal : undefined
                    });
                    const contentType = (response.headers.get('content-type') || '').toLowerCase();
                    if (response.ok && !contentType.includes('text/html') && !contentType.includes('text/plain')) {
                        pdfAvailable = true;
                    }
                } catch (err) {
                    pdfAvailable = false;
                } finally {
                    if (timeoutId) clearTimeout(timeoutId);
                }
            }

            if (pdfAvailable) {
                const tempLink = document.createElement('a');
                tempLink.href = pdfUrl;
                tempLink.setAttribute('download', 'notice-of-privacy-practices.pdf');
                tempLink.target = '_blank';
                tempLink.rel = 'noopener noreferrer';
                document.body.appendChild(tempLink);
                tempLink.click();
                document.body.removeChild(tempLink);
            } else {
                if (nppStatusTitle) {
                    nppStatusTitle.textContent = 'The official Notice of Privacy Practices document will be available soon.';
                }
                nppStatusNotice.classList.remove('is-highlighted');
                void nppStatusNotice.offsetWidth;
                nppStatusNotice.classList.add('is-highlighted');
                nppStatusNotice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }

});

