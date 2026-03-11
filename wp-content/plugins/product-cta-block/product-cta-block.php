<?php
/**
 * Plugin Name: Product Call-to-Action Block
 * Plugin URI:  https://example.com/produkt-cta-block
 * Description: A call-to-action button block with animation images.
 * Version:     1.0.0
 * Author:      iconate Gesellschaft für Kommunikation und Medien mbH
 * License:     GPL-2.0-or-later
 * Text Domain: product-cta-block
 */

defined( 'ABSPATH' ) || exit;

// Register the block type using metadata from block.json.
function product_cta_block_register() {
    register_block_type( __DIR__ . '/block.json', array(
        'render_callback' => 'product_cta_block_render',
    ) );
}
add_action( 'init', 'product_cta_block_register' );

// Server-side render callback.
function product_cta_block_render( $attributes, $content ) {
    $image1      = $attributes['image1']      ?? array();
    $image2      = $attributes['image2']      ?? array();
    $image3      = $attributes['image3']      ?? array();
    $contentImg  = $attributes['contentImage'] ?? array();
    $contentText = $attributes['contentText'] ?? '';
    $buttonText  = $attributes['buttonText']  ?? 'Mehr erfahren';
    $buttonUrl   = $attributes['buttonUrl']   ?? '#';
    $buttonTarget = ! empty( $attributes['buttonNewTab'] ) ? '_blank' : '_self';
    $rel          = $buttonTarget === '_blank' ? 'rel="noopener noreferrer"' : '';

    $img1_url = esc_url( $image1['url'] ?? '' );
    $img2_url = esc_url( $image2['url'] ?? '' );
    $img3_url = esc_url( $image3['url'] ?? '' );
    $img1_alt = esc_attr( $image1['alt'] ?? '' );
    $img2_alt = esc_attr( $image2['alt'] ?? '' );
    $img3_alt = esc_attr( $image3['alt'] ?? '' );
    $cimg_url = esc_url( $contentImg['url'] ?? '' );
    $cimg_alt = esc_attr( $contentImg['alt'] ?? '' );

    // Read and sanitize the anchor attribute
    $anchor = ! empty( $attributes['anchor'] ) ? ' id="' . esc_attr( $attributes['anchor'] ) . '"' : '';

    ob_start();
    ?>
    <div class="pcta-wrapper" data-pcta<?php echo $anchor; ?>>
        <div class="pcta-sticky-container">
            <div class="pcta-scene">

                <div class="pcta-images">
                    <div class="pcta-img pcta-img--1">
                        <?php if ( $img1_url ) : ?>
                            <img src="<?php echo $img1_url; ?>" alt="<?php echo $img1_alt; ?>">
                        <?php else : ?>
                            <div class="pcta-img-placeholder">Bild 1</div>
                        <?php endif; ?>
                    </div>
                    <div class="pcta-img pcta-img--2">
                        <?php if ( $img2_url ) : ?>
                            <img src="<?php echo $img2_url; ?>" alt="<?php echo $img2_alt; ?>">
                        <?php else : ?>
                            <div class="pcta-img-placeholder">Bild 2</div>
                        <?php endif; ?>
                    </div>
                    <div class="pcta-img pcta-img--3">
                        <?php if ( $img3_url ) : ?>
                            <img src="<?php echo $img3_url; ?>" alt="<?php echo $img3_alt; ?>">
                        <?php else : ?>
                            <div class="pcta-img-placeholder">Bild 3</div>
                        <?php endif; ?>
                    </div>
                </div>

                <div class="pcta-content">
                    <?php if ( $cimg_url ) : ?>
                        <div class="pcta-content-image">
                            <img src="<?php echo $cimg_url; ?>" alt="<?php echo $cimg_alt; ?>">
                        </div>
                    <?php endif; ?>
                    <?php if ( $contentText ) : ?>
                        <div class="pcta-content-text">
                            <?php echo wp_kses_post( $contentText ); ?>
                        </div>
                    <?php endif; ?>
                </div>

                <div class="pcta-button-wrap">
                    <a class="pcta-button"
                       href="<?php echo esc_url( $buttonUrl ); ?>"
                       target="<?php echo $buttonTarget; ?>"
                        <?php echo $rel; ?>>
                        <?php echo esc_html( $buttonText ); ?>
                    </a>
                </div>
            </div>
        </div>

    </div>
    <?php
    return ob_get_clean();
}

// Enqueue frontend CSS and JS on non-admin pages.
function product_cta_block_frontend_assets() {
    if ( ! is_admin() ) {
        wp_enqueue_style(
            'produkt-cta-block-frontend',
            plugin_dir_url( __FILE__ ) . 'assets/frontend.css',
            array(), '1.0.0'
        );
        wp_enqueue_script(
            'produkt-cta-block-frontend',
            plugin_dir_url( __FILE__ ) . 'assets/frontend.js',
            array(), '1.0.0', true
        );
    }
}
add_action( 'wp_enqueue_scripts', 'product_cta_block_frontend_assets' );