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
});