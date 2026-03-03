<?php
/**
 * Title: Page logo
 * Slug: propvisionx/page-logo
 * Categories: content
 * Description: Print the page logo
 * Inserter: false
 *
 * @package iconate
 * @subpackage Prop_Vision_X
 */
?>

<!-- wp:image {"className":"logo","sizeSlug":"full","linkDestination":"none"} -->
<figure class="wp-block-image size-full logo"><img src="<?php echo esc_url( get_parent_theme_file_uri( 'assets/img/logo-propvisionx.webp' ) ); ?>" alt="" /></figure>
<!-- /wp:image -->