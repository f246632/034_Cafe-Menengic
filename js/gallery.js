/* ========================================
   Cafe Menengic - Gallery & Lightbox
   Image Gallery with Keyboard Navigation
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {

    // ===================================
    // Gallery & Lightbox Setup
    // ===================================

    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentImageIndex = 0;
    let imageArray = [];

    // Build image array from gallery items
    galleryItems.forEach((item, index) => {
        const imageUrl = item.getAttribute('data-image');
        const imageAlt = item.querySelector('img').getAttribute('alt') || 'Gallery Image';

        imageArray.push({
            url: imageUrl,
            alt: imageAlt
        });

        // Add click event to gallery items
        item.addEventListener('click', () => {
            openLightbox(index);
        });

        // Add keyboard accessibility
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `View ${imageAlt} in full screen`);

        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });
    });

    // ===================================
    // Lightbox Functions
    // ===================================

    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling

        // Focus on close button for accessibility
        setTimeout(() => {
            lightboxClose.focus();
        }, 100);
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling

        // Return focus to the gallery item that was clicked
        if (galleryItems[currentImageIndex]) {
            galleryItems[currentImageIndex].focus();
        }
    }

    function updateLightboxImage() {
        if (imageArray[currentImageIndex]) {
            const img = imageArray[currentImageIndex];
            lightboxImage.src = img.url;
            lightboxImage.alt = img.alt;

            // Add loading animation
            lightboxImage.style.opacity = '0';

            lightboxImage.onload = () => {
                lightboxImage.style.transition = 'opacity 0.3s ease';
                lightboxImage.style.opacity = '1';
            };

            // Update navigation button states
            updateNavigationButtons();
        }
    }

    function updateNavigationButtons() {
        // Disable/enable prev/next buttons based on position
        if (currentImageIndex === 0) {
            lightboxPrev.style.opacity = '0.5';
            lightboxPrev.style.cursor = 'not-allowed';
        } else {
            lightboxPrev.style.opacity = '1';
            lightboxPrev.style.cursor = 'pointer';
        }

        if (currentImageIndex === imageArray.length - 1) {
            lightboxNext.style.opacity = '0.5';
            lightboxNext.style.cursor = 'not-allowed';
        } else {
            lightboxNext.style.opacity = '1';
            lightboxNext.style.cursor = 'pointer';
        }
    }

    function showPreviousImage() {
        if (currentImageIndex > 0) {
            currentImageIndex--;
            updateLightboxImage();
        }
    }

    function showNextImage() {
        if (currentImageIndex < imageArray.length - 1) {
            currentImageIndex++;
            updateLightboxImage();
        }
    }

    // ===================================
    // Event Listeners
    // ===================================

    // Close button
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    // Previous button
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', showPreviousImage);
    }

    // Next button
    if (lightboxNext) {
        lightboxNext.addEventListener('click', showNextImage);
    }

    // Click outside image to close
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // ===================================
    // Keyboard Navigation
    // ===================================

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPreviousImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
            case 'Home':
                currentImageIndex = 0;
                updateLightboxImage();
                break;
            case 'End':
                currentImageIndex = imageArray.length - 1;
                updateLightboxImage();
                break;
        }
    });

    // ===================================
    // Touch/Swipe Support for Mobile
    // ===================================

    let touchStartX = 0;
    let touchEndX = 0;
    const minSwipeDistance = 50;

    if (lightbox) {
        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);

        lightbox.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, false);
    }

    function handleSwipe() {
        const swipeDistance = touchEndX - touchStartX;

        if (Math.abs(swipeDistance) > minSwipeDistance) {
            if (swipeDistance > 0) {
                // Swipe right - show previous
                showPreviousImage();
            } else {
                // Swipe left - show next
                showNextImage();
            }
        }
    }

    // ===================================
    // Preload Adjacent Images
    // ===================================

    function preloadAdjacentImages() {
        const preloadIndexes = [currentImageIndex - 1, currentImageIndex + 1];

        preloadIndexes.forEach(index => {
            if (index >= 0 && index < imageArray.length) {
                const img = new Image();
                img.src = imageArray[index].url;
            }
        });
    }

    // Preload images when lightbox opens
    lightbox.addEventListener('transitionend', () => {
        if (lightbox.classList.contains('active')) {
            preloadAdjacentImages();
        }
    });

    // ===================================
    // Gallery Grid Animation on Scroll
    // ===================================

    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'fadeInUp 0.5s ease-out';
                    entry.target.style.opacity = '1';
                }, index * 50); // Stagger animation
                galleryObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    // Set initial opacity and observe
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        galleryObserver.observe(item);
    });

    // ===================================
    // Gallery Filter (Optional Enhancement)
    // ===================================

    // This could be extended to filter gallery by category
    // For now, all images are shown

    // ===================================
    // Accessibility: Screen Reader Support
    // ===================================

    if (lightbox) {
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Image gallery lightbox');
    }

    if (lightboxImage) {
        lightboxImage.setAttribute('role', 'img');
    }

    // Update ARIA labels when navigating
    function updateAriaLabels() {
        const currentPosition = `Image ${currentImageIndex + 1} of ${imageArray.length}`;
        if (lightboxImage) {
            lightboxImage.setAttribute('aria-label', `${imageArray[currentImageIndex].alt}. ${currentPosition}`);
        }
    }

    // Call on image update
    const originalUpdateLightboxImage = updateLightboxImage;
    updateLightboxImage = function() {
        originalUpdateLightboxImage();
        updateAriaLabels();
    };

    // ===================================
    // Console Gallery Info
    // ===================================

    console.log(`%c Gallery loaded with ${imageArray.length} images`, 'color: #8B4513; font-weight: bold;');

});
