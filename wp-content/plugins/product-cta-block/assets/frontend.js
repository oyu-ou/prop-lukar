(function () {
    'use strict';

    /**
     * Target end positions for each image, expressed as percentages
     * of the scene's width (x) and height (y).
     * At progress = 0, all images sit centered on top of each other.
     * At progress = 1, each image has moved to its respective offset.
     */
    const POSITIONS = {
        img1: { x: -34, y: -31 }, // top-left
        img2: { x:  34, y: -31 }, // top-right
        img3: { x:   0, y:  34 }, // bottom-center
    };

    /**
     * Easing function: ease-out with a configurable exponent.
     * Starts fast and decelerates toward the end, giving the
     * animation a snappy feel without a slow wind-up.
     *
     * @param  {number} t  Raw progress value between 0 and 1.
     * @return {number}    Eased progress value between 0 and 1.
     */
    function easeOut(t) {
        // Exponent 2.5 sits between quadratic (2) and cubic (3):
        // fast enough to feel responsive, gentle enough not to snap.
        return 1 - Math.pow(1 - t, 2.5);
    }

    /**
     * Linear interpolation between two values.
     * Returns the value that is `t` of the way from `a` to `b`.
     * `t` is clamped to [0, 1] to prevent overshooting.
     *
     * @param  {number} a  Start value.
     * @param  {number} b  End value.
     * @param  {number} t  Blend factor (0 = a, 1 = b).
     * @return {number}    Interpolated value.
     */
    function lerp(a, b, t) {
        return a + (b - a) * Math.min(Math.max(t, 0), 1);
    }

    /**
     * Initialises the scroll animation for a single `.pcta-wrapper` block.
     * Called once per block found on the page.
     *
     * Strategy:
     * - The wrapper has `height: 500vh`, giving it plenty of scroll real-estate.
     * - The inner `.pcta-sticky-container` uses `position: sticky; top: 0`,
     *   so it stays in view while the user scrolls through the wrapper.
     * - A scroll listener reads how far into the wrapper the user has scrolled,
     *   converts that to a 0–1 progress value, and drives the animation purely
     *   via inline transforms — no scroll locking, no synthetic scroll events.
     *
     * @param {HTMLElement} wrapper  The `[data-pcta]` root element.
     */
    function initBlock(wrapper) {
        const scene   = wrapper.querySelector('.pcta-scene');
        const img1    = wrapper.querySelector('.pcta-img--1');
        const img2    = wrapper.querySelector('.pcta-img--2');
        const img3    = wrapper.querySelector('.pcta-img--3');
        const content = wrapper.querySelector('.pcta-content');

        if (!scene || !img1) return;

        /**
         * Applies a given animation progress to the DOM.
         * Translates each image from its center (progress = 0)
         * to its designated end position (progress = 1).
         * Also toggles the content overlay once the spread is nearly complete.
         *
         * @param {number} p  Visual progress value between 0 and 1.
         */
        function applyProgress(p) {
            const ease = easeOut(p);

            // Read live dimensions so the layout works at any viewport size.
            const w = scene.offsetWidth;
            const h = scene.offsetHeight;

            /**
             * Moves a single image element to its interpolated position.
             * The base transform keeps the image centered (`-50%, -50%`);
             * we add the animated offset on top of that.
             *
             * @param {HTMLElement} el    The image wrapper element.
             * @param {number}      xPct  Target X offset as % of scene width.
             * @param {number}      yPct  Target Y offset as % of scene height.
             */
            function setImg(el, xPct, yPct) {
                const curX = lerp(0, (xPct / 100) * w, ease);
                const curY = lerp(0, (yPct / 100) * h, ease);

                let baseTranslateX = '50';
                let baseTranslateY = '50';
                let startRotate    = 0;
                let startScale     = 1;

                if (el.classList.contains('pcta-img--2')) {
                    baseTranslateX = '45';
                    baseTranslateY = '50';
                    startRotate    = 13;
                    startScale     = 0.98;
                } else if (el.classList.contains('pcta-img--3')) {
                    baseTranslateX = '53';
                    baseTranslateY = '45';
                    startRotate    = -12;
                    startScale     = 0.96;
                }

                // Rotation und Scale: Startwert → 0/1 analog zur Position
                const curRotate = lerp(startRotate, 0, ease);
                const curScale  = lerp(startScale,  1, ease);

                el.style.transform = `translate(calc(-${baseTranslateX}% + ${curX}px), calc(-${baseTranslateY}% + ${curY}px)) rotate(${curRotate}deg) scale(${curScale})`;
            }

            setImg(img1, POSITIONS.img1.x, POSITIONS.img1.y);
            setImg(img2, POSITIONS.img2.x, POSITIONS.img2.y);
            setImg(img3, POSITIONS.img3.x, POSITIONS.img3.y);

            // Reveal the text content only once the images have spread far
            // enough apart (85%) to leave the center area clear.
            content.classList.toggle('is-visible', p >= 0.85);
            const buttonWrap = wrapper.querySelector('.pcta-button-wrap');
            if (buttonWrap) {
                buttonWrap.classList.toggle('is-visible', p >= 0.85);
            }

            // Scene: Scale 0.85 → 1 und Opacity 0 → 1, direkt scroll-gesteuert
            const sceneScale   = lerp(0.85, 1,    ease);
            const sceneOpacity = lerp(0,    1,    ease);
            scene.querySelector('.pcta-content').style.transform = `translate(-50%, -50%) scale(${sceneScale})`;
            scene.querySelector('.pcta-content').style.opacity   = sceneOpacity;
        }

        // Tracks the raw (un-sped-up) scroll progress from the previous frame.
        // Used to detect scroll direction without comparing sped-up values,
        // which would cause the direction check to flicker (see below).
        let lastRawProgress = 0;

        /**
         * Scroll handler — recalculates and applies animation progress
         * on every scroll event.
         *
         * Progress is derived purely from scroll position relative to the
         * wrapper, so it stays correct after page refresh, browser back/forward,
         * and programmatic scrolls.
         *
         * When scrolling backwards the raw progress is multiplied by a speed
         * factor > 1, making the reverse animation feel snappier than the
         * forward one.
         */
        function onScroll() {
            const wrapperRect = wrapper.getBoundingClientRect();

            // Total scrollable distance inside the wrapper
            // (wrapper height minus one viewport = the range where sticky is active).
            const totalScroll = wrapper.offsetHeight - window.innerHeight;

            // The animation completes over the first 60% of that range;
            // the remaining 40% is a "hold" phase where the final state stays visible.
            const ANIMATION_PORTION = 0.6;
            const animationScroll   = totalScroll * ANIMATION_PORTION;

            // How many pixels the user has scrolled past the wrapper's top edge.
            // Negative when the wrapper hasn't reached the viewport top yet.
            const scrolled = -wrapperRect.top;

            // Normalise to [0, 1] over the animation scroll range.
            const rawProgress = Math.min(1, Math.max(0, scrolled / animationScroll));

            // Compare against the *raw* progress from last frame — not a sped-up
            // value — so the direction check is stable and doesn't oscillate.
            const goingBack = rawProgress < lastRawProgress;

            // Apply a speed multiplier when scrolling backwards so the
            // images snap back together more quickly than they spread apart.
            const speed = goingBack ? 1.8 : 1.0;

            // Scale the raw progress by the speed factor, then clamp to [0, 1].
            // This effectively compresses the reverse animation into a shorter
            // scroll distance without touching the easing curve.
            const visualProgress = Math.min(1, Math.max(0, rawProgress * speed));

            // Store raw (not visual) progress for next frame's direction check.
            lastRawProgress = rawProgress;

            applyProgress(visualProgress);
        }

        // Passive listener: we never call preventDefault here, so the browser
        // can optimise scrolling on its own thread without waiting for JS.
        window.addEventListener('scroll', onScroll, { passive: true });

        // Run once immediately to handle pages that load mid-scroll
        // (e.g. after a browser back navigation or anchor link).
        onScroll();
    }

    /**
     * Entry point — finds all Product CTA blocks on the page and initialises
     * each one independently, so multiple blocks can coexist without conflict.
     */
    function init() {
        document.querySelectorAll('[data-pcta]').forEach(initBlock);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOM is already ready (script loaded with `defer` or at end of body).
        init();
    }

})();