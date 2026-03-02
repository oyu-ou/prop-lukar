<?php
/**
 * Title: Main Element mit Hero (leer)
 * Slug: propvisionx/main-hero-empty
 * Categories: content
 *
 * @package iconate
 * @subpackage Prop_Vision_X
 */
?>

<!-- wp:template-part {"slug": "hero"} /-->

<!-- wp:group {"tagName":"main","layout":{"type":"constrained"}} -->
<main class="wp-block-group">

  <!-- Beispielstruktur: Spalten, Gruppen, Headings ohne Text -->
  <!-- wp:group {"layout":{"type":"grid","columnCount":2}} -->
  <div class="wp-block-group">

    <!-- Linke Spalte -->
    <div class="wp-block-group" style="display:flex; flex-direction:column; justify-content:stretch;">
      <!-- wp:heading -->
      <h2 class="wp-block-heading">Titel hier</h2>
      <!-- /wp:heading -->

      <!-- wp:heading {"level":3} -->
      <h3 class="wp-block-heading"><em>Untertitel hier</em></h3>
      <!-- /wp:heading -->
    </div>

    <!-- Rechte Spalte -->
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

    <!-- Textabsätze leer, Redakteur kann schreiben -->
    <div class="wp-block-group" style="padding-top:0;padding-bottom:0; display:flex; flex-direction:column;">
      <!-- wp:paragraph -->
      <p>Hier Text einfügen …</p>
      <!-- /wp:paragraph -->

      <!-- wp:paragraph -->
      <p>Hier Text einfügen …</p>
      <!-- /wp:paragraph -->
    </div>

  </div>
  <!-- /wp:group -->

</main>
<!-- /wp:group -->