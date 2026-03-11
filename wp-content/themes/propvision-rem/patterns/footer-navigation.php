<?php
/**
 * Title: Footer navigation
 * Slug: propvision-rem/footer-navigation
 * Categories: content
 * Description: Print the footer navigation
 * Inserter: false
 *
 * @package iconate
 * @subpackage Prop_Vision_rem
 */

// Get current language
$lang = substr( get_locale(), 0, 2 );

// Define the urls
$urls = [
    'de' => [
        'privacy' => '/datenschutz',
        'imprint' => '/impressum',
    ],
    'en' => [
        'privacy' => '/en/privacy',
        'imprint' => '/en/imprint',
    ],
];

// Get the url data array
$u = $urls[$lang] ?? $urls['de'];
?>

<!-- wp:navigation {"overlayMenu":"never","layout":{"type":"flex","orientation":"vertical","justifyContent":"right"}} -->
    <!-- wp:navigation-link {"label":"<?php esc_attr_e( 'Privacy', 'propvision-rem' ); ?>","url":"<?php echo esc_url( $u['privacy'] ); ?>","kind":"custom"} /-->
    <!-- wp:navigation-link {"label":"<?php esc_attr_e( 'Imprint', 'propvision-rem' ); ?>","url":"<?php echo esc_url( $u['imprint'] ); ?>","kind":"custom"} /-->
<!-- /wp:navigation -->