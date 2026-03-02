<?php
/**
 * Title: Main section
 * Slug: propvisionx/main-section
 * Categories: content
 *
 * @package iconate
 * @subpackage Prop_Vision_X
 */
?>

<!-- wp:group {"style":{"spacing":{"padding":{"top":"var:preset|spacing|100","bottom":"var:preset|spacing|100","left":"var:preset|spacing|40","right":"var:preset|spacing|40"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="padding-top:var(--wp--preset--spacing--100);padding-right:var(--wp--preset--spacing--40);padding-bottom:var(--wp--preset--spacing--100);padding-left:var(--wp--preset--spacing--40)">

  <!-- Headline leer, Redakteur kann schreiben -->
  <!-- wp:heading {"style":{"layout":{"columnSpan":2}}} -->
  <h2 class="wp-block-heading">Titel hier einfügen</h2>
  <!-- /wp:heading -->

  <!-- Zwei-Spalten Layout -->
  <!-- wp:group {"style":{"spacing":{"blockGap":"var:preset|spacing|40","margin":{"top":"0"}}},"layout":{"type":"grid","columnCount":2}} -->
  <div class="wp-block-group" style="margin-top:0">

    <!-- Linke Spalte -->
    <!-- wp:group {"style":{"spacing":{"blockGap":"var:preset|spacing|40"}},"layout":{"type":"flex","orientation":"vertical","justifyContent":"stretch"}} -->
    <div class="wp-block-group">
      <div class="wp-block-group" style="display:flex; flex-direction:column;">
        <!-- wp:heading {"level":3} -->
        <h3 class="wp-block-heading"><em>Untertitel hier einfügen</em></h3>
        <!-- /wp:heading -->
      </div>
    </div>
    <!-- /wp:group -->

    <!-- Rechte Spalte -->
    <!-- wp:group {"layout":{"type":"flex","orientation":"vertical","justifyContent":"right"}} -->
    <div class="wp-block-group" style="display:flex; flex-direction:column; justify-content:right;">
      <!-- wp:heading {"level":3} -->
      <h3 class="wp-block-heading">Punkt 1</h3>
      <!-- /wp:heading -->

      <!-- wp:heading {"level":3} -->
      <h3 class="wp-block-heading">Punkt 2</h3>
      <!-- /wp:heading -->

      <!-- wp:heading {"level":3} -->
      <h3 class="wp-block-heading">Punkt 3</h3>
      <!-- /wp:heading -->
    </div>
    <!-- /wp:group -->

    <!-- Textabsätze leer -->
    <!-- wp:group {"style":{"spacing":{"blockGap":"var:preset|spacing|20","padding":{"top":"0","bottom":"0"}}},"layout":{"type":"flex","orientation":"vertical"}} -->
    <div class="wp-block-group" style="padding-top:0;padding-bottom:0; display:flex; flex-direction:column;">
      <!-- wp:paragraph -->
      <p>Hier Text einfügen …</p>
      <!-- /wp:paragraph -->

      <!-- wp:paragraph -->
      <p>Hier Text einfügen …</p>
      <!-- /wp:paragraph -->
    </div>
    <!-- /wp:group -->

  </div>
  <!-- /wp:group -->

</div>
<!-- /wp:group -->