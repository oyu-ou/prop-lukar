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

                        // Go through all items and remove class 'is-active'
                        items.forEach( ( navigationTextItem ) => {
                            navigationTextItem.classList.remove( 'is-active' );
                        } );

                        // Add 'is-active' class to current item
                        activeItem.classList.add('is-active');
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

            // Fallback: if no item is active, activate the first one.
            // Runs on every scroll so it reliably catches the case where the user
            // scrolls back to the top before the first item reaches the viewport center.
            window.addEventListener( 'scroll', function (event) {
                const hasActive = navEntries.some( function ( n ) {
                    return n.entry.classList.contains( 'is-active' );
                } );
                if ( navEntries.length > 0 && ( ! hasActive || ( this.scrollY === 0 && ! navEntries[ 0 ].entry.classList.contains( 'is-active' ) ) ) ) {
                    navEntries.forEach( ( navEntry ) => {
                        navEntry.entry.classList.remove( 'is-active' );
                        navEntry.item.classList.remove( 'is-active' );
                    } );

                    navEntries[ 0 ].entry.classList.add( 'is-active' );
                    navEntries[ 0 ].item.classList.add( 'is-active' );
                }
            }, { passive: true } );
        }
    }
} )();
