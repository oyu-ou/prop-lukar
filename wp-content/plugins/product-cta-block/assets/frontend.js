/**
 * Product CTA Block – Frontend Scroll Animation
 *
 * Flow:
 * 1. Normal scrolling until the wrapper's top edge hits the browser top.
 * 2. Scroll is locked; wheel/touch delta drives the animation (progress 0 → 1).
 * 3. At progress = 1 the lock releases – normal scrolling continues downward.
 * 4. Scrolling back up re-engages the lock and closes the animation in reverse.
 */

( function () {
    'use strict';

    // Triangle end positions – reduced to keep images closer to center
    const POSITIONS = {
        img1: { x: -34, y: -31 }, // top left
        img2: { x:  34, y: -31 }, // top right
        img3: { x:   0, y:  34 }, // bottom center
    };

    // Total scroll delta needed to complete the animation
    const SCROLL_DELTA = 600;

    function easeInOut( t ) {
        return t < 0.5 ? 2 * t * t : -1 + ( 4 - 2 * t ) * t;
    }

    function lerp( a, b, t ) {
        return a + ( b - a ) * Math.min( Math.max( t, 0 ), 1 );
    }

    function initBlock( wrapper ) {
        const scene   = wrapper.querySelector( '.pcta-scene' );
        const img1    = wrapper.querySelector( '.pcta-img--1' );
        const img2    = wrapper.querySelector( '.pcta-img--2' );
        const img3    = wrapper.querySelector( '.pcta-img--3' );
        const content = wrapper.querySelector( '.pcta-content' );

        if ( ! scene || ! img1 ) return;

        let progress    = 0;
        let locked      = false;
        let accumulated = 0;
        let touchStartY = 0;

        function getSceneSize() {
            return { w: scene.offsetWidth, h: scene.offsetHeight };
        }

        function applyProgress( p ) {
            const ease     = easeInOut( p );
            const { w, h } = getSceneSize();

            function setImg( el, xPct, yPct ) {
                const curX = lerp( 0, ( xPct / 100 ) * w, ease );
                const curY = lerp( 0, ( yPct / 100 ) * h, ease );
                el.style.transform = `translate(calc(-50% + ${ curX }px), calc(-50% + ${ curY }px))`;
            }

            setImg( img1, POSITIONS.img1.x, POSITIONS.img1.y );
            setImg( img2, POSITIONS.img2.x, POSITIONS.img2.y );
            setImg( img3, POSITIONS.img3.x, POSITIONS.img3.y );

            content.classList.toggle( 'is-visible', p >= 0.85 );
        }

        function lockScroll() {
            if ( locked ) return;
            locked = true;
            // Pin the page exactly so the wrapper top sits at the browser top
            const rect = wrapper.getBoundingClientRect();
            window.scrollBy( 0, rect.top );
            document.body.style.overflow = 'hidden';
        }

        function unlockScroll() {
            if ( ! locked ) return;
            locked = false;
            document.body.style.overflow = '';
        }

        function onScroll() {
            if ( locked ) return;

            const rect = wrapper.getBoundingClientRect();

            // Engage when scrolling down and wrapper top reaches the browser top
            if ( rect.top <= 0 && rect.bottom > window.innerHeight && progress < 1 ) {
                accumulated = progress * SCROLL_DELTA;
                lockScroll();
                return;
            }

            // Re-engage when scrolling back up and wrapper comes back into view
            // (user has scrolled past and is now coming back up)
            if ( rect.top >= 0 && rect.bottom <= window.innerHeight * 1.5 && progress > 0 ) {
                accumulated = progress * SCROLL_DELTA;
                lockScroll();
            }
        }

        function handleDelta( delta ) {
            if ( ! locked ) return;

            accumulated += delta;
            accumulated  = Math.max( 0, Math.min( SCROLL_DELTA, accumulated ) );
            progress     = accumulated / SCROLL_DELTA;

            applyProgress( progress );

            if ( progress >= 1 ) {
                // Animation complete – release and let user scroll down
                unlockScroll();
                return;
            }

            if ( progress <= 0 ) {
                // Animation reversed to start – release and nudge page upward
                // so the wrapper clears the lock zone and normal upward scrolling works
                unlockScroll();
                window.scrollBy( 0, -1 );
                return;
            }
        }

        function shouldLock() {
            const rect = wrapper.getBoundingClientRect();
            // Wrapper is at or above the top and still partially visible
            return rect.top <= 0 && rect.bottom > window.innerHeight * 0.2;
        }

        function onWheel( e ) {
            // Engage lock on the fly if fast scrolling skipped the scroll event
            if ( ! locked && shouldLock() && progress < 1 ) {
                accumulated = progress * SCROLL_DELTA;
                lockScroll();
            }

            if ( ! locked ) return;
            e.preventDefault();
            handleDelta( e.deltaY );
        }

        function onTouchStart( e ) {
            touchStartY = e.touches[ 0 ].clientY;
        }

        function onTouchMove( e ) {
            if ( ! locked && shouldLock() && progress < 1 ) {
                accumulated = progress * SCROLL_DELTA;
                lockScroll();
            }

            if ( ! locked ) return;
            e.preventDefault();
            const delta = touchStartY - e.touches[ 0 ].clientY;
            touchStartY = e.touches[ 0 ].clientY;
            handleDelta( delta );
        }

        window.addEventListener( 'scroll',     onScroll,     { passive: true } );
        window.addEventListener( 'wheel',       onWheel,      { passive: false } );
        window.addEventListener( 'touchstart',  onTouchStart, { passive: true } );
        window.addEventListener( 'touchmove',   onTouchMove,  { passive: false } );

        onScroll();
    }

    function init() {
        document.querySelectorAll( '[data-pcta]' ).forEach( initBlock );
    }

    if ( document.readyState === 'loading' ) {
        document.addEventListener( 'DOMContentLoaded', init );
    } else {
        init();
    }

} )();