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

// Add an action for init handling
add_action( 'init', function() {
    // Check for a specific function
    if ( !function_exists( 'unregister_block_pattern' ) ) {
        return;
    }

    // Remove the loading of remote block pattern
    add_filter( 'should_load_remote_block_patterns', '__return_false' );

    // Define array to unregister some pattern
    $patternNameToRemove = [
        'core/query-standard-posts', 'core/query-medium-posts', 'core/query-small-posts',
        'core/query-grid-posts', 'core/query-large-title-posts', 'core/query-offset-posts',
    ];

    // Go through the array
    foreach ($patternNameToRemove as $patternName) {
        // Unregister the given block pattern
        unregister_block_pattern( $patternName );
    }
} );