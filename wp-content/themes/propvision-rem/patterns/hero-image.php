<?php
/**
 * Title: Hero image
 * Slug: propvision-rem/hero-image
 * Categories: content
 * Description: Print the hero image
 * Inserter: false
 *
 * @package iconate
 * @subpackage Prop_Vision_rem
 */
?>

<!-- wp:image {"sizeSlug":"full","linkDestination":"none"} -->
<figure class="wp-block-image size-full"><img src="<?php echo esc_url( get_stylesheet_directory_uri() . '/assets/img/hero.webp' ); ?>" alt="" /></figure>
<!-- /wp:image -->