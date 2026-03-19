// Add event listener for content loaded
document.addEventListener('DOMContentLoaded', () => {
    // Contact handling
    let contactButton = document.querySelector('.contact-section .sticky .wp-block-button__link');
    if (contactButton) {
        // Get the contact wrapper
        let contactWrapperId = contactButton.getAttribute('aria-controls');
        let contactWrapperElement = document.getElementById(contactWrapperId);

        // Register click event to the button
        contactButton.addEventListener('click', () => {
            // Get current state
            let isOpen = contactButton.ariaExpanded === 'true';

            // If the contact wrapper given
            if (contactWrapperElement) {
                // Toggle the visibility of contact wrapper and button
                contactWrapperElement.ariaHidden = String(isOpen);
                contactButton.ariaExpanded = String(!isOpen);

                // If the contact wrapper is shown
                if (contactButton.ariaExpanded) {
                    // Select the first input and focus it
                    contactWrapperElement.querySelector('input[type="text"]')?.focus();
                }
            }
        });

        // Register the keydown-event on the contact wrapper
        contactWrapperElement.addEventListener('keydown', (event) => {
            // Check for a specific key
            if (event.key === 'Escape') {
                // Hide the contact section
                contactWrapperElement.ariaHidden = 'true';
                contactButton.ariaExpanded = 'false';

                // Set focus on the button
                contactButton.focus();
            }
        });

        // Get closing button
        let closingButton = document.querySelector('.close-contact-form-section');
        if (closingButton) {
            // Register click event
            closingButton.addEventListener('click', () => {
                // Hide the contact section
                contactWrapperElement.ariaHidden = 'true';
                contactButton.ariaExpanded = 'false';

                // Set focus on the button
                contactButton.focus();
            });

            // Register keydown event
            closingButton.addEventListener('keydown', (event) => {
                // Check for specific keys
                if (['Enter', ' '].includes(event.key)) {
                    // Hide the contact section
                    contactWrapperElement.ariaHidden = 'true';
                    contactButton.ariaExpanded = 'false';
                }
            });
        }
    }

    videoSectionScroll();

    contactFormFilled();
});

/**
 * Video section scroll animation
 */
function videoSectionScroll() {
    const section = document.querySelector(
        'main > .entry-content > .video-section'
    );

    if (!section) return;

    const video = section.querySelector('figure.wp-block-video video');
    if (!video) return;

    window.addEventListener('scroll', () => {
        const rect = section.getBoundingClientRect();
        const sectionHeight = window.innerHeight;

        // rect.top: sectionHeight = not visible yet, 0 = sticky
        const progress = Math.min(Math.max(1 - rect.top / sectionHeight, 0), 1);

        video.style.transform = `translate(-50%, -50%) scale(${0.5 + progress * 0.5})`;
    }, { passive: true });
}


function contactFormFilled() {
    const form = document.querySelector('#contact-section-wrapper form');
    if (!form) return;

    function checkFilled(input) {
        const label = input.closest('label');
        if (!label) return;
        label.classList.toggle('is-filled', input.value.trim() !== '');
    }

    form.querySelectorAll('input[type="text"], input[type="email"], textarea').forEach(input => {
        input.addEventListener('input', () => checkFilled(input));
        input.addEventListener('change', () => checkFilled(input));

        // Check initial state
        checkFilled(input);
    });
}