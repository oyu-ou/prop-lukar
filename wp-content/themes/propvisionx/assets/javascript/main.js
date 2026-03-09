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
});