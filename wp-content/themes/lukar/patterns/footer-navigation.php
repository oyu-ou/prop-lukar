<?php
/**
 * Title: lukar - Footer navigation
 * Slug: lukar/footer-navigation
 * Categories: content
 * Description: Print the footer navigation
 * Inserter: false
 *
 * @package iconate
 * @subpackage lukar
 */

// Get current language
$lang = substr( get_locale(), 0, 2 );

// Define the urls
$urls = [
    'de' => [
        'privacy' => '/datenschutz',
        'imprint' => '/impressum',
        'terms-and-conditions' => '/agbs',
    ],
    'en' => [
        'privacy' => '/en/privacy',
        'imprint' => '/en/imprint',
        'terms-and-conditions' => '/en/terms-and-conditions',
    ],
];

// Get the url data array
$u = $urls[$lang] ?? $urls['de'];
?>

<!-- wp:navigation {"overlayMenu":"never","layout":{"type":"flex","orientation":"vertical","justifyContent":"right"}} -->
    <!-- wp:navigation-link {"label":"<?php esc_attr_e( 'Privacy', 'lukar' ); ?>","url":"<?php echo esc_url( $u['privacy'] ); ?>","kind":"custom"} /-->
    <!-- wp:navigation-link {"label":"<?php esc_attr_e( 'Imprint', 'lukar' ); ?>","url":"<?php echo esc_url( $u['imprint'] ); ?>","kind":"custom"} /-->
    <!-- wp:navigation-link {"label":"<?php esc_attr_e( 'Terms and conditions', 'lukar' ); ?>","url":"<?php echo esc_url( $u['terms-and-conditions'] ); ?>","kind":"custom"} /-->
<!-- /wp:navigation -->