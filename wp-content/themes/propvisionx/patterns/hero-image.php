<?php
/**
 * Title: Hero image
 * Slug: propvisionx/hero-image
 * Categories: content
 * Description: Print the hero image
 * Inserter: false
 *
 * @package iconate
 * @subpackage Prop_Vision_X
 */
?>

<!-- wp:image {"sizeSlug":"full","linkDestination":"none"} -->
<figure class="wp-block-image size-full"><img src="<?php echo esc_url( get_parent_theme_file_uri( 'assets/img/hero.webp' ) ); ?>" alt="" /></figure>
<!-- /wp:image -->