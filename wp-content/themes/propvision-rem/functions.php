<?php

// Add action to enqueue scripts of theme
add_action( 'wp_enqueue_scripts', function() {
    // Define variables
    $parent_handle = 'propvisionx-general-style';

    // Enqueue parent style
    wp_enqueue_style(
        $parent_handle,
        get_template_directory_uri() . '/style.css',
        [],
        wp_get_theme()->parent()->get( 'Version' )
    );

    // Enqueue main style
    wp_enqueue_style(
        'propvision-rem-main-style',
        get_stylesheet_uri(),
        [ $parent_handle ],
        '1.0.0'
    );

    // Enqueue the main script file
    wp_enqueue_script(
        'propvision-rem-main-script',
        get_theme_file_uri( '/assets/javascript/main.js' ),
        [],
        '1.0.0',
        true
    );
} );

// Do some handling after set up the theme
add_action( 'after_setup_theme', function() {
    // Add the main style as editor style
    add_editor_style( get_stylesheet_uri() );
} );