<?php
/**
 * Title: Main navigation
 * Slug: propvision-rem/main-navigation
 * Categories: content
 * Description: Print the main navigation
 * Inserter: false
 *
 * @package iconate
 * @subpackage Prop_Vision_rem
 */

// Get current language
$lang = substr( get_locale(), 0, 2 );

// Define the urls
$language_prefix_definition = [
    'de' => '/',
    'en' => '/en/',
];

// Get the url data array
$language_prefix = $language_prefix_definition[$lang] ?? $language_prefix_definition['de'];
?>

<!-- wp:navigation {"overlayMenu":"auto","layout":{"type":"flex","orientation":"horizontal","justifyContent":"right"}} -->
    <!-- wp:navigation-link {"label":"All-In-One","url":"<?php echo $language_prefix; ?>#all-in-one","kind":"custom"} /-->
    <!-- wp:navigation-link {"label":"<?php esc_attr_e( 'Our promise', 'propvision-rem' ); ?>","url":"<?php echo $language_prefix . '#' . esc_attr( __( 'our-promise', 'propvision-rem' ) ); ?>","kind":"custom"} /-->
    <!-- wp:navigation-link {"label":"lukar°","url":"<?php echo $language_prefix; ?>#lukar","kind":"custom"} /-->
    <!-- wp:navigation-link {"label":"<?php esc_attr_e( 'The team', 'propvision-rem' ); ?>","url":"<?php echo $language_prefix . '#' . esc_attr( __( 'the-team', 'propvision-rem' ) ); ?>","kind":"custom"} /-->
<!-- /wp:navigation -->