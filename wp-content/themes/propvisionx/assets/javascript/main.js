// Add event listener for content loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get each menu item
    document.querySelectorAll('header .wp-block-navigation-item__content').forEach((link, i) => {
        // If the link doesn't contain the show class
        if (!link.classList.contains('show')) {
            // Animate links when header/menu is visible
            setTimeout(() => link.classList.add('show'), i * 200); // 200ms stagger per link
        }
    });

    // Check for the title in the hero section
    let heroTitle = document.querySelector('.hero-title > h1');
    if (heroTitle) {
        // Define the speed
        let speed = 0.9;

        // Add event listener for scrolling
        window.addEventListener('scroll', () => {
            // Calculate the offset
            const offset = window.scrollY * (speed - 1);

            // Set the transform style to the title
            heroTitle.style.transform = 'translateY(' + offset + 'px)';
        });
    }
});