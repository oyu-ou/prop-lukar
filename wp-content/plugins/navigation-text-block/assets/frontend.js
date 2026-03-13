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

        // ── 1. Build navigation ──────────────────────────────────────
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

            // Check for first item
            if (index === 0) {
                // Add is active classes
                item.classList.add('is-active');
                entry.classList.add('is-active');
            }

            navInner.appendChild( entry );
            navEntries.push( { entry: entry, item: item } );
        } );

        block.style.position = 'relative';

        // Set some information
        const navHeight   = nav.offsetHeight;
        nav.style.top      = 'calc((100vh - ' + navHeight + 'px) / 2)';
        nav.style.position = 'sticky';

        // ── 2. Highlight active nav entry on scroll ──────────────────
        // Entry becomes active when the item reaches the viewport center
        // Highlight active nav entry based on which item currently contains
        // the viewport center – works correctly in both scroll directions.
        function updateActiveEntry() {
            const mid = window.innerHeight / 2;
            let activeIndex = -1;

            navEntries.forEach( function ( n, index ) {
                const rect = n.item.getBoundingClientRect();
                // Item is considered active when the viewport center is within its bounds
                if ( rect.top <= mid && rect.bottom >= mid ) {
                    activeIndex = index;
                }
            } );

            // Fallback: if no item covers the midpoint (e.g. scrolled to the very top),
            // activate the first item.
            if ( activeIndex === -1 ) {
                activeIndex = 0;
            }

            navEntries.forEach( function ( n, index ) {
                n.entry.classList.toggle( 'is-active', index === activeIndex );
            } );

            // Go through all items and remove class 'is-active'
            items.forEach( ( navigationTextItem ) => {
                navigationTextItem.classList.remove( 'is-active' );
            } );

            // Add 'is-active' class to current item
            items[activeIndex].closest( '.navigation-text-item' ).classList.add('is-active');
        }

        window.addEventListener( 'scroll', updateActiveEntry, { passive: true } );
        window.addEventListener( 'resize', updateActiveEntry, { passive: true } );
        updateActiveEntry();
    }
} )();
