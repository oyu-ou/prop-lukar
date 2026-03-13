<?php
/**
 * Title: Contact section
 * Slug: lukar/contact-section
 * Categories: content
 * Description: Print the contact section
 * Inserter: false
 *
 * @package iconate
 * @subpackage lukar
 */

// Get current language
$lang = substr( get_locale(), 0, 2 );
?>

<!-- wp:group {"className":"contact-section","layout":{"type":"constrained"}} -->
<div class="wp-block-group contact-section">
    <!-- wp:buttons -->
    <div class="wp-block-buttons">
        <!-- wp:button {"tagName":"button","className":"sticky"} -->
        <div class="wp-block-button sticky">
            <button type="button" class="wp-block-button__link" aria-expanded="false" aria-controls="contact-section-wrapper">
                <?php echo __( 'Contact us', 'lukar' ); ?>
            </button>
        </div>
        <!-- /wp:button -->
    </div>
    <!-- /wp:buttons -->

    <!-- wp:group {"layout":{"type":"constrained"}} -->
    <div id="contact-section-wrapper" class="wp-block-group" aria-hidden="true">
        <!-- wp:buttons -->
        <div class="wp-block-buttons">
            <!-- wp:button {"tagName":"button"} -->
            <div class="wp-block-button">
                <button type="button" class="wp-block-button__link close-contact-form-section">
                    <?php echo __( 'Close', 'lukar' ); ?>
                </button>
            </div>
            <!-- /wp:button -->
        </div>
        <!-- /wp:buttons -->

        <!-- wp:contact-form-7/contact-form-selector {"id":30,"hash":"5c16227","title":"Kontakt"} -->
        <div class="wp-block-contact-form-7-contact-form-selector">[contact-form-7 id="5c16227" title="Kontakt"]</div>
        <!-- /wp:contact-form-7/contact-form-selector -->
    </div>
    <!-- /wp:group -->
</div>
<!-- /wp:group -->