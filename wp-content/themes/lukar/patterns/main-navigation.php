<?php
/**
 * Title: lukar - Main navigation
 * Slug: lukar/main-navigation
 * Categories: content
 * Description: Print the main navigation
 * Inserter: false
 *
 * @package iconate
 * @subpackage lukar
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
    <!-- wp:navigation-link {"label":"Lösungen","url":"<?php echo $language_prefix; ?>#unser-versprechen","kind":"custom"} /-->
    <!-- wp:navigation-link {"label":"Das Team","url":"<?php echo $language_prefix; ?>#das-team","kind":"custom"} /-->
<!-- /wp:navigation -->