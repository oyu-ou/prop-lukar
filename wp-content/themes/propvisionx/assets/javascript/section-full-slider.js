// Add event listener for content loaded
document.addEventListener('DOMContentLoaded', () => {
    // Go through all slider wrapper
    document.querySelectorAll('.full-slider-section').forEach((fullSliderWrapper) => {
        // Get the swiper element
        let swiperElement = fullSliderWrapper.querySelector('.swiper');
        if (swiperElement.swiper) {
            // Init the scroll hijack
            initScrollHijack(swiperElement);
        } else {
            // Init the variable
            let initialized = false;

            // Define the observer
            let mutationObserver = new MutationObserver((mutations, observer) => {
                // Go through each mutation
                for (let mutation of mutations) {
                    // Check if the element is initialized
                    if (initialized) {
                        return;
                    }

                    // Check if the class changed with 'swiper-initialized'
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class'
                        && swiperElement.classList.contains('swiper-initialized') && swiperElement.swiper) {
                        // Set flag
                        initialized = true;

                        // Disconnect the observer
                        observer.disconnect();

                        // Init the scroll hijack
                        initScrollHijack(swiperElement);
                    }
                }
            });

            // Register the observer of the swiper element
            mutationObserver.observe(swiperElement, {attributes: true, attributeFilter: ['class']});
        }

        // Get all heading blocks
        fullSliderWrapper.querySelectorAll('.wp-block-heading').forEach((blockHeading) => {
            // Hide this block
            blockHeading.hidden = 'true';
        });

        // Create headline text element
        let swiperHeadlineTextElement = document.createElement('h2');
        swiperHeadlineTextElement.classList.add('swiper-headline-text');

        // Create headline overlay and append the headline text
        let swiperHeadlineOverlay = document.createElement('div');
        swiperHeadlineOverlay.classList.add('swiper-headline-overlay');
        swiperHeadlineOverlay.append(swiperHeadlineTextElement);

        // Add the headline overlay element into the full slider wrapper
        fullSliderWrapper.append(swiperHeadlineOverlay);
    });

    /**
     * Init the scroll hijack
     *
     * @param swiperElement
     */
    function initScrollHijack(swiperElement) {
        // Get the swiper instance
        let swiper = swiperElement.swiper;
        if (!swiper) {
            return;
        }

        // Define some variables
        let scrollBuffer = 0;
        let lastSlideTime = 0;
        const BUFFER_NEEDED = 80;
        const SCROLL_THRESHOLD = 50;
        const SLIDE_COOLDOWN = parseInt(swiperElement.closest('[data-cb-speed]').dataset.cbSpeed) + 100;

        // Check if the swiper is at the top viewport
        function isSwiperAtViewportTop() {
            // Define some variables
            let headerHeight = getHeaderHeight();
            let rect = swiperElement.getBoundingClientRect();

            return rect.top <= headerHeight + SCROLL_THRESHOLD && rect.top >= -(SCROLL_THRESHOLD);
        }
        
        // Function for onWheel handling
        function onWheel(event) {
            // Check for block the scrolling, if the contact section is open
            if (document.querySelector('button[aria-controls="contact-section-wrapper"][aria-expanded="true"]')) {
                return;
            }

            // Check if the swiper is not on the top viewport
            if (!isSwiperAtViewportTop()) {
                // Reset the variable
                scrollBuffer = 0;

                return;
            }

            // Define variables
            const now = Date.now();
            const inCooldown = now - lastSlideTime < SLIDE_COOLDOWN;
            let atFirst = swiper.isBeginning;
            let atLast  = swiper.isEnd;

            // Scroll to top and if the first element, scroll normal
            if (event.deltaY < 0 && atFirst && !inCooldown) {
                // Reset the variable
                scrollBuffer = 0;

                return;
            }

            // Scroll to bottom and if the last element, scroll normal
            if (event.deltaY > 0 && atLast && !inCooldown) {
                // Reset the variable
                scrollBuffer = 0;

                return;
            }

            // In all other cases, scrolling
            event.preventDefault();

            // Check time
            if (inCooldown) {
                // Reset variable
                scrollBuffer = 0;

                return;
            }

            // Add the delta to scroll buffer
            scrollBuffer += event.deltaY;

            // Check for the scroll buffer
            if (Math.abs(scrollBuffer) >= BUFFER_NEEDED) {
                // Change some variables
                lastSlideTime = now;
                scrollBuffer  = 0;

                // Check which side to slide
                if (event.deltaY > 0) {
                    swiper.slideNext();
                } else {
                    swiper.slidePrev();
                }
            }
        }

        // Define variable for mobile
        let touchStartY = 0;

        // Function on touch start
        function onTouchStart(event) {
            touchStartY = event.touches[0].clientY;
        }

        // Function on touch move
        function onTouchMove(event) {
            // Check if is the swiper is at the top viewport
            if (!isSwiperAtViewportTop()) {
                return;
            }

            // Define variables
            let deltaY = touchStartY - event.touches[0].clientY;
            let atFirst = swiper.isBeginning;
            let atLast  = swiper.isEnd;

            // Check for special handling
            if ((deltaY < 0 && atFirst) || (deltaY > 0 && atLast)) {
               return;
            }

            // Prevent the default handling
            event.preventDefault();

            // Check the difference
            if (Math.abs(deltaY) > 40) {
                // Check for difference to decide the slide direction
                deltaY > 0 ? swiper.slideNext() : swiper.slidePrev();

                // Reset the variable
                touchStartY = event.touches[0].clientY;
            }
        }

        // Add event listeners
        window.addEventListener('wheel', onWheel, {passive: false});
        window.addEventListener('touchstart', onTouchStart, {passive: true});
        window.addEventListener('touchmove', onTouchMove, {passive: false});

        // Get the headline text element
        let headlineTextElement = document.querySelector('.swiper-headline-text');

        // Function to update the headline
        function updateHeadline(index, animate = true) {
            // Define some variables
            let slide = swiper.slides[index];
            let newText = slide?.querySelector('.wp-block-heading')?.innerText ?? '';

            // If this call is to animate
            if (!animate) {
                headlineTextElement.textContent = newText;
                return;
            }

            // Hide the text, change the text and show it
            headlineTextElement.classList.add('is-hidden');

            setTimeout(() => {
                headlineTextElement.textContent = newText;
                headlineTextElement.classList.remove('is-hidden');
            }, 250);
        }

        // Init handling to update the headline
        updateHeadline(swiper.activeIndex, false);

        // Register event after change a slide
        swiper.on('slideChange', () => {
            // Update the headline
            updateHeadline(swiper.activeIndex);
        });
    }

    // Function to get the header height
    function getHeaderHeight() {
        // Get the header
        let header = document.querySelector('header.wp-block-template-part');
        if (!header) {
            return 0;
        }

        // Check for specific position of the header
        let style = getComputedStyle(header);
        if (style.position === 'fixed' || style.position === 'sticky') {
            return header.offsetHeight;
        }

        return 0;
    }
});