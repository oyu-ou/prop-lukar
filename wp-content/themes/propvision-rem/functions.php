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

    // Enqueue style and scripts for cookie consent
    wp_enqueue_script(
        'frontend-cc-config',
        get_theme_file_uri() . '/assets/ext/cookie-consent/javascript/config.js',
        [ 'frontend-cc-iframemanager', 'frontend-cc-cookie-consent' ],
        '1.0.0',
        [ 'in_footer' => true ]
    );
    wp_enqueue_script(
            'frontend-cc-service-necessary',
            get_theme_file_uri() . '/assets/ext/cookie-consent/javascript/services/necessary.js',
            [ 'frontend-cc-iframemanager', 'frontend-cc-cookie-consent' ],
            '1.0.0',
            [ 'in_footer' => true ]
    );
    wp_enqueue_script(
        'frontend-cc-service-matomo',
        get_theme_file_uri() . '/assets/ext/cookie-consent/javascript/services/matomo.js',
        [ 'frontend-cc-iframemanager', 'frontend-cc-cookie-consent' ],
        '1.0.0',
        [ 'in_footer' => true ]
    );
    wp_enqueue_script(
        'frontend-cc-init-cookie-consent',
        get_theme_file_uri() . '/assets/ext/cookie-consent/javascript/init-cookie-consent.js',
        [ 'frontend-cc-iframemanager', 'frontend-cc-cookie-consent' ],
        '1.0.0',
        [ 'in_footer' => true ]
    );
} );

add_action( 'init', function() {
    // Load the language entries
    load_theme_textdomain('propvision-rem', get_stylesheet_directory() . '/languages');
} );

// Do some handling after set up the theme
add_action( 'after_setup_theme', function() {
    // Add the main style as editor style
    add_editor_style( get_stylesheet_uri() );
} );

// Add action to wp_head
add_action( 'wp_head', function() {
    // If the user is not logged in
    if ( !is_user_logged_in() ) {
        ?>
        <!-- Matomo -->
        <script type="text/plain" data-category="matomo">
            var _paq = window._paq = window._paq || [];
            /* tracker methods like "setCustomDimension" should be called before "trackPageView" */
            _paq.push(['trackPageView']);
            _paq.push(['enableLinkTracking']);
            (function() {
                var u="//matomo.propvision-rem.com/";
                _paq.push(['setTrackerUrl', u+'matomo.php']);
                _paq.push(['setSiteId', '1']);
                var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
                g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
            })();
        </script>
        <!-- End Matomo Code -->
        <?php
    }
} );