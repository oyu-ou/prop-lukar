<?php
/**
 * Plugin Name: Navigation Text Block
 * Description: A two-column block with a sticky navigation and scrollable content.
 * Version: 1.0.0
 * Author: iconate Gesellschaft für Kommunikation und Medien mbH
 * Text Domain: navigation-text-block
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function navigation_text_block_register_blocks() {
    register_block_type( __DIR__ . '/build/navigation-text' );
    register_block_type( __DIR__ . '/build/navigation-text-item' );
}
add_action( 'init', 'navigation_text_block_register_blocks' );

/**
 * Enqueue frontend script only when the block is present on the page.
 */
function navigation_text_block_enqueue_frontend() {
    if ( ! is_singular() ) return;

    global $post;
    if ( ! $post || ! has_block( 'navigation-text-block/navigation-text', $post ) ) return;

    wp_enqueue_script(
        'navigation-text-block-frontend',
        plugin_dir_url( __FILE__ ) . 'assets/frontend.js',
        [],
        '1.0.0',
        true
    );
}
add_action( 'wp_enqueue_scripts', 'navigation_text_block_enqueue_frontend' );
