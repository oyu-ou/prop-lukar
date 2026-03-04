<?php
/**
 * Title: Copyright
 * Slug: propvisionx/copyright
 * Categories: content
 * Description: Print the copyright with the current year
 * Inserter: false
 *
 * @package iconate
 * @subpackage Prop_Vision_X
 */
?>

<!-- wp:paragraph {"align":"center"} -->
<p class="has-text-align-center"><span class="blog-name"><?php echo get_bloginfo( 'name' ); ?></span> <span class="copyright-year">&copy; <?php echo date( 'Y' ); ?></span></p>
<!-- /wp:paragraph -->