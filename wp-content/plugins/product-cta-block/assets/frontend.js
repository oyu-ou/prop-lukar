/**
 * Product CTA Block – Frontend Scroll Animation
 *
 * Approach: Instead of locking body overflow, we use a tall sentinel element
 * that sits in the document flow. An IntersectionObserver watches when the
 * wrapper is pinned, then a dedicated scroll listener on a hidden overflow
 * container drives the animation progress cleanly.
 *
 * Flow:
 * 1. Page scrolls normally until wrapper top reaches HEADER_OFFSET.
 * 2. A fixed overlay captures all scroll input via a transparent div.
 * 3. Progress drives the animation (0 → 1).
 * 4. At 0 or 1: overlay removed, normal scrolling resumes from correct position.
 */

( function () {
    'use strict';

    const POSITIONS = {
        img1: { x: -34, y: -31 },
        img2: { x:  34, y: -31 },
        img3: { x:   0, y:  34 },
    };

    const SCROLL_DELTA  = 600;

    // Dynamic header offset – reads the actual sticky header height
    const header = document.querySelector( 'header.wp-block-template-part' );
    const HEADER_OFFSET = header ? header.offsetHeight : 0;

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
        let accumulated = 0;
        let locked      = false;
        let touchStartY = 0;
        let pinnedScrollY = 0; // page scroll position when locked

        // ── Apply animation progress ─────────────────────────────

        function applyProgress( p ) {
            const ease = easeInOut( p );
            const w    = scene.offsetWidth;
            const h    = scene.offsetHeight;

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

        // ── Lock: pin the page at the correct scroll position ────

        function lock( fromProgress ) {
            if ( locked ) return;

            pinnedScrollY = getLockScrollY();
            window.scrollTo( 0, pinnedScrollY );

            // Restore progress and accumulated from the passed-in value
            progress    = Math.min( 1, Math.max( 0, fromProgress ) );
            accumulated = progress * SCROLL_DELTA;
            locked      = true;

            window.addEventListener( 'scroll', onScrollWhileLocked, { passive: false } );
        }

        function unlock() {
            if ( ! locked ) return;
            locked = false;
            window.removeEventListener( 'scroll', onScrollWhileLocked );
        }

        // Continually re-pin the scroll position while locked
        function onScrollWhileLocked() {
            window.scrollTo( 0, pinnedScrollY );
        }

        let cooldown = false;

        function startCooldown() {
            cooldown = true;
            setTimeout( () => { cooldown = false; }, 600 );
        }

        // ── Handle incoming delta (wheel or touch) ───────────────

        function handleDelta( delta ) {
            if ( ! locked ) return;

            accumulated = Math.max( 0, Math.min( SCROLL_DELTA, accumulated + delta ) );
            progress    = accumulated / SCROLL_DELTA;
            applyProgress( progress );

            if ( progress >= 1 ) {
                unlock();
                startCooldown();
                window.scrollTo( 0, pinnedScrollY + SCROLL_DELTA + 50 );
            } else if ( progress <= 0 ) {
                unlock();
                startCooldown();
                window.scrollTo( 0, pinnedScrollY - 50 );
            }
        }

        // ── Check if we should engage the lock ───────────────────

        function getLockScrollY() {
            // Walk up the DOM to get the true absolute offset
            let top = 0;
            let el  = wrapper;
            while ( el ) {
                top += el.offsetTop;
                el   = el.offsetParent;
            }
            return top - HEADER_OFFSET;
        }

        function checkLock( incomingDelta ) {
            if ( locked )   return true;
            if ( cooldown ) return false;

            const lockY    = getLockScrollY();
            const scrollY  = window.scrollY;
            const goingDown = incomingDelta > 0;
            const goingUp   = incomingDelta < 0;

            // Approaching from above – must be exactly at lockY, not before
            if ( goingDown && progress <= 0 && scrollY >= lockY && scrollY <= lockY + 5 ) {
                lock( 0 );
                return true;
            }

            // Already mid-animation (e.g. page loaded mid-scroll)
            if ( scrollY > lockY && scrollY < lockY + SCROLL_DELTA ) {
                lock( ( scrollY - lockY ) / SCROLL_DELTA );
                return true;
            }

            // Approaching from below – scrolling back up into the lock zone
            if ( goingUp && progress >= 1 && scrollY >= lockY + SCROLL_DELTA - 5 && scrollY <= lockY + SCROLL_DELTA + 10 ) {
                lock( 1 );
                return true;
            }

            return false;
        }

        // ── Wheel ────────────────────────────────────────────────

        function onWheel( e ) {
            const shouldCapture = checkLock( e.deltaY );
            if ( shouldCapture || locked ) {
                e.preventDefault();
                handleDelta( e.deltaY );
            }
        }

        // ── Touch ────────────────────────────────────────────────

        function onTouchStart( e ) {
            touchStartY = e.touches[ 0 ].clientY;
        }

        function onTouchMove( e ) {
            const delta = touchStartY - e.touches[ 0 ].clientY;
            touchStartY = e.touches[ 0 ].clientY;

            const shouldCapture = checkLock( delta );
            if ( shouldCapture || locked ) {
                e.preventDefault();
                handleDelta( delta );
            }
        }

        // ── Keyboard (arrow keys, Page Down/Up, Space) ───────────

        function onKeyDown( e ) {
            const keyDeltas = {
                ArrowDown: 80,  ArrowUp: -80,
                PageDown:  400, PageUp:  -400,
                ' ':       400,
            };
            const delta = keyDeltas[ e.key ];
            if ( ! delta ) return;

            const shouldCapture = checkLock( delta );
            if ( shouldCapture || locked ) {
                e.preventDefault();
                handleDelta( delta );
            }
        }

        // ── Register ─────────────────────────────────────────────

        document.addEventListener( 'wheel',      onWheel,      { passive: false } );
        document.addEventListener( 'keydown',    onKeyDown,    { passive: false } );
        window.addEventListener(   'touchstart', onTouchStart, { passive: true } );
        window.addEventListener(   'touchmove',  onTouchMove,  { passive: false } );

        // Handle page load with pre-existing scroll position
        const rectOnLoad = wrapper.getBoundingClientRect();
        if ( rectOnLoad.top <= HEADER_OFFSET && rectOnLoad.bottom >= window.innerHeight ) {
            lock( progress );
        }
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