<?php

// Enqueue some scripts
add_action( 'wp_enqueue_scripts', function() {
    // Enqueue style and scripts for cookie consent
    wp_enqueue_style('cc-iframemanager',
        get_template_directory_uri() . '/assets/ext/cookie-consent/css/iframemanager.css'
    );
    wp_enqueue_style('cc-cookie-consent',
        get_template_directory_uri() . '/assets/ext/cookie-consent/css/cookieconsent.css'
    );
    wp_enqueue_style('cc-custom-cookie-consent',
        get_template_directory_uri() . '/assets/ext/cookie-consent/css/cookie-consent-custom.css'
    );
    wp_enqueue_script(
        'frontend-cc-iframemanager',
        get_template_directory_uri() . '/assets/ext/cookie-consent/javascript/iframemanager.js',
        [],
        '1.0.0',
        [ 'in_footer' => true ]
    );
    wp_enqueue_script(
        'frontend-cc-cookie-consent',
        get_template_directory_uri() . '/assets/ext/cookie-consent/javascript/cookieconsent.js',
        [],
        '1.0.0',
        [ 'in_footer' => true ]
    );

    // Enqueue the main style file
    wp_enqueue_style( 'propvisionx-main-style', get_template_directory_uri() . '/style.css', [], '1.0.0' );

    // Enqueue the main script file
    wp_enqueue_script(
        'propvisionx-main-script',
        get_template_directory_uri() . '/assets/javascript/main.js',
        [],
        '1.0.0',
        true
    );

    // Enqueue the script for full slider
    wp_enqueue_script(
        'propvisionx-full-slider-script',
        get_template_directory_uri() . '/assets/javascript/section-full-slider.js',
        [],
        '1.0.0',
        true
    );
} );

// Do some handling after set up the theme
add_action( 'after_setup_theme', function() {
    // Add the main style as editor style
    add_editor_style( get_template_directory_uri() . '/style.css' );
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
    $pattern_name_to_remove = [
        'core/query-standard-posts', 'core/query-medium-posts', 'core/query-small-posts',
        'core/query-grid-posts', 'core/query-large-title-posts', 'core/query-offset-posts',
    ];

    // Go through the array
    foreach ($pattern_name_to_remove as $pattern_name) {
        // Unregister the given block pattern
        unregister_block_pattern( $pattern_name );
    }
} );

// Filter to disable specific blocks
add_filter( 'allowed_block_types_all', function( $allowed_blocks, $editor_context ) {
    // Get all the registered blocks
    $all_registered_blocks = WP_Block_Type_Registry::get_instance()->get_all_registered();

    // Define list for disabled blocks
    $blocks_to_disable = [
        'core/embed', 'core/archives', 'core/calendar', 'core/categories', 'core/latest-comments',
        'core/latest-posts', 'core/page-list', 'core/page-list-item', 'core/rss',
        'core/search', 'core/social-links', 'core/social-link', 'core/tag-cloud',
        'core/navigation', 'core/site-logo', 'core/site-title', 'core/site-tagline',
        'core/query', 'core/post-navigation-link', 'core/post-template', 'core/query-pagination',
        'core/query-pagination-next', 'core/query-pagination-numbers', 'core/query-pagination-previous',
        'core/query-no-results', 'core/read-more', 'core/posts-list', 'core/avatar',
        'core/post-title', 'core/post-excerpt', 'core/post-featured-image', 'core/post-content',
        'core/post-author', 'core/post-author-name', 'core/post-date', 'core/post-terms',
        'core/post-navigation-link', 'core/read-more', 'core/comments', 'core/comment-author-name',
        'core/comment-author-name', 'core/comment-date', 'core/comment-edit-link', 'core/comment-reply-link',
        'core/comment-template', 'core/comments-title', 'core/comments-pagination', 'core/comments-pagination-next',
        'core/comments-pagination-numbers', 'core/comments-pagination-previous', 'core/post-comments-form',
        'core/loginout', 'core/term-description', 'core/query-title', 'core/post-author-biography', 'core/math',
        'core/post-comments-count', 'core/post-comments-link', 'core/post-time-to-read',
        'core/term-count', 'core/term-name', 'core/terms-query', 'core/freeform', 'core/verse',
    ];

    // Go through all blocks to disable
    foreach ( $blocks_to_disable as $block_name ) {
        // Check if the block name is given
        if ( isset( $all_registered_blocks[ $block_name ] ) ) {
            // Unset the block
            unset( $all_registered_blocks[ $block_name ] );
        }
    }

    return array_keys( $all_registered_blocks );
}, 10, 2 );

// Add action for init phpmailer
add_action( 'phpmailer_init', function( $phpmailer ) {
    // Check if the constants are defined
    if ( defined( 'SMTP_HOST' ) && defined( 'SMTP_PORT' )
        && defined( 'SMTP_AUTH' ) && defined( 'SMTP_AUTO_TLS' )
        && defined( 'SMTP_SECURE' )
        && defined( 'SMTP_USERNAME' ) && defined( 'SMTP_PASSWORD' )
        && defined( 'SMTP_FROM' ) && defined( 'SMTP_FROM_NAME' )
        && SMTP_HOST !== '' && SMTP_PORT > 0 && SMTP_FROM !== '' && SMTP_FROM_NAME !== '' ) {
        $phpmailer->isSMTP();
        $phpmailer->Host        = SMTP_HOST;
        $phpmailer->Port        = SMTP_PORT;
        $phpmailer->SMTPAuth    = SMTP_AUTH;
        $phpmailer->SMTPAutoTLS = SMTP_AUTO_TLS;
        $phpmailer->SMTPSecure  = SMTP_SECURE;
        $phpmailer->Username    = SMTP_USERNAME;
        $phpmailer->Password    = SMTP_PASSWORD;
        $phpmailer->From        = SMTP_FROM;
        $phpmailer->FromName    = SMTP_FROM_NAME;
    }
} );

// Add filter to render the block
add_filter( 'render_block', function( $block_content, $block ) {
    // If it not the core/video-block
    if ( $block['blockName'] !== 'core/video' ) {
        return $block_content;
    }
    
    $block_content .= '<div class="video__control--overlay">';
        $block_content.= '<button title="' . __('Play video', 'propvisionx-theme') . '" data-video-action="play"></button>';
    $block_content .= '</div>';
    
    $block_content .= '<div class="video__control--wrapper">';
        $block_content .= '<div class="video__control--toolbar">';
    
            // Button - louder
            $block_content .= '<button title="' . __('Increase volume', 'propvisionx-theme') . '" class="video__control--toolbar--item" data-video-action="volume-up" data-hint="' . __('Use the volume button on the device', 'propvisionx-theme') . '"><span class="hint"></span></button>';
    
            // Button - quieter
            $block_content .= '<button title="' . __('Decrease volume', 'propvisionx-theme') . '" class="video__control--toolbar--item" data-video-action="volume-down" data-hint="' . __('Use the volume button on the device', 'propvisionx-theme') . '"><span class="hint"></span></button>';
    
            // Button - mute
            $block_content .= '<button title="' . __('Mute video', 'propvisionx-theme') . '" aria-pressed="false" class="video__control--toolbar--item" data-video-action="volume-mute"></button>';
        
        $block_content .= '</div>';
    
        $block_content .= '<div class="video__control--toolbar--additional">';
            $block_content .= '<button title="' . __('Fullscreen', 'propvisionx-theme') . '" aria-pressed="false" class="fullscreen" data-video-action="fullscreen"></button>';
        $block_content .= '</div>';
        
    $block_content .= '</div>';
    
    return $block_content;
}, 10, 2 );

// Include some other sections
include __DIR__ . '/includes/security.php';