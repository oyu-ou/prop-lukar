/**
 * Navigation Text Block – Frontend Script
 */
( function () {
    'use strict';

    document.addEventListener( 'DOMContentLoaded', function () {
        document.querySelectorAll( '.navigation-text-block' ).forEach( initBlock );
    } );

    function getCounter( index, type ) {
        if ( type === 'letters' ) {
            return String.fromCharCode( 65 + index );
        }
        return String( index + 1 ).padStart( 2, '0' );
    }

    function initBlock( block ) {
        const counterType = block.dataset.counterType || 'numbers';
        const items       = block.querySelectorAll( '.navigation-text-item' );
        const nav         = block.querySelector( '.navigation-text-block__nav' );
        const navInner    = block.querySelector( '.navigation-text-block__nav-inner' );

        if ( ! navInner || ! nav || items.length === 0 ) return;

        // ── 1. Create placeholder to preserve nav width in flex flow ──
        // Prevents the content area from expanding left when the nav
        // switches to position:fixed.
        const navPlaceholder = document.createElement( 'div' );
        navPlaceholder.className = 'navigation-text-block__nav-placeholder';
        //nav.parentNode.insertBefore( navPlaceholder, nav );

        // ── 2. Build navigation ──────────────────────────────────────
        const navEntries = [];

        items.forEach( function ( item, index ) {
            const title   = item.dataset.navTitle || '';
            const counter = getCounter( index, counterType );

            // Assign unique anchor ID
            const anchorId = 'ntb-item-' + index + '-' + Math.random().toString( 36 ).slice( 2, 6 );
            const anchor   = item.querySelector( '.navigation-text-item__anchor-target' );
            if ( anchor ) anchor.id = anchorId;

            // Set counter inside item
            const counterEl = item.querySelector( '.navigation-text-item__counter' );
            if ( counterEl ) counterEl.textContent = counter;

            // Create nav entry
            const entry           = document.createElement( 'a' );
            entry.className       = 'navigation-text-block__nav-entry';
            entry.href            = '#' + anchorId;

            const counterSpan         = document.createElement( 'span' );
            counterSpan.className     = 'ntb-nav-counter';
            counterSpan.textContent   = '/' + counter;
            counterSpan.setAttribute( 'aria-hidden', 'true' );

            const titleSpan       = document.createElement( 'span' );
            titleSpan.className   = 'ntb-nav-title';
            titleSpan.textContent = title;

            entry.appendChild( counterSpan );
            entry.appendChild( titleSpan );

            // Smooth scroll on click
            entry.addEventListener( 'click', function ( e ) {
                e.preventDefault();
                const target = document.getElementById( anchorId );
                if ( target ) target.scrollIntoView( { behavior: 'smooth', block: 'start' } );
            } );

            navInner.appendChild( entry );
            navEntries.push( { entry: entry, item: item } );
        } );

        // ── 3. Sticky logic ──────────────────────────────────────────
        // Three states:
        //   'before' → nav is in normal flow, scrolls with page
        //   'fixed'  → nav is fixed at viewport center, placeholder holds the space
        //   'after'  → block end reached, nav is absolute at bottom of block

        let currentState = 'before';

        function updateStickyState() {
            const blockRect  = block.getBoundingClientRect();
            const navWidth   = navPlaceholder.offsetWidth || nav.offsetWidth;
            const navHeight  = nav.offsetHeight;
            const viewportH  = window.innerHeight;
            const stickyTop  = ( viewportH - navHeight ) / 2;

            // Keep placeholder width in sync with nav
            navPlaceholder.style.width     = '100%';
            navPlaceholder.style.flexBasis = '50%';

            const shouldBeFixed = blockRect.top    <= stickyTop;
            const shouldBeAfter = blockRect.bottom <= stickyTop + navHeight;

            if ( ! shouldBeFixed && currentState !== 'before' ) {
                // Before sticky zone: nav in normal flow
                currentState       = 'before';
                nav.classList.remove('nav-sticky');
                /*nav.style.position = 'relative';
                nav.style.top      = '';
                nav.style.bottom   = '';
                nav.style.width    = '';
                nav.style.left     = '';
                navPlaceholder.style.display = 'none';*/

            } else if ( shouldBeAfter && currentState !== 'after' ) {
                // Block end reached: anchor nav to bottom of block
                currentState       = 'after';
                nav.classList.remove('nav-sticky');
                /*nav.style.position = 'absolute';
                nav.style.top      = 'auto';
                nav.style.bottom   = '0';
                nav.style.left     = '0';
                nav.style.width    = navWidth + 'px';
                navPlaceholder.style.display = 'block';*/

            } else if ( shouldBeFixed && ! shouldBeAfter && currentState !== 'fixed' ) {
                // Inside sticky zone: fix nav at viewport center
                currentState       = 'fixed';
                nav.classList.add('nav-sticky');
                /*nav.style.position = 'fixed';
                nav.style.top      = stickyTop + 'px';
                nav.style.bottom   = 'auto';
                nav.style.left     = navPlaceholder.getBoundingClientRect().left + 'px';
                nav.style.width    = navWidth + 'px';
                navPlaceholder.style.display = 'block';*/
            }

            // Continuously update left position while fixed (handles resize)
            if ( currentState === 'fixed' ) {
                //nav.style.left = navPlaceholder.getBoundingClientRect().left + 'px';
            }
        }

        // Hide placeholder initially
        navPlaceholder.style.display = 'none';

        block.style.position = 'relative';

        window.addEventListener( 'scroll', updateStickyState, { passive: true } );
        window.addEventListener( 'resize', updateStickyState, { passive: true } );
        updateStickyState();

        // ── 4. Highlight active nav entry on scroll ──────────────────
        // Entry becomes active when the item reaches the viewport center
        if ( 'IntersectionObserver' in window ) {
            const observer = new IntersectionObserver( function ( entries ) {
                entries.forEach( function ( entry ) {
                    if ( entry.isIntersecting ) {
                        const activeItem = entry.target.closest( '.navigation-text-item' );
                        navEntries.forEach( function ( n ) {
                            n.entry.classList.toggle( 'is-active', n.item === activeItem );
                        } );
                        const activeNavEntry = navEntries.find( function ( n ) {
                            return n.item === activeItem;
                        } );
                        if ( activeNavEntry ) {
                            activeNavEntry.entry.scrollIntoView( { behavior: 'smooth', block: 'nearest' } );
                        }
                    }
                } );
            }, {
                root: null,
                rootMargin: '-40% 0px -40% 0px', // Active when item crosses viewport center
                threshold: 0,
            } );

            items.forEach( function ( item ) {
                const anchor = item.querySelector( '.navigation-text-item__anchor-target' );
                if ( anchor ) observer.observe( anchor );
            } );
        }
    }
} )();
