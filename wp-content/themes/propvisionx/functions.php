<?php

// Enqueue some scripts
add_action( 'wp_enqueue_scripts', function() {
    // Enqueue the main style file
    wp_enqueue_style( 'propvisionx-main-style', get_stylesheet_uri(), [], '1.0.0' );
} );

// Do some handling after set up the theme
add_action( 'after_setup_theme', function() {
    // Add the main style as editor style
    add_editor_style( get_stylesheet_uri() );
} );