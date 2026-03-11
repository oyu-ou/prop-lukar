<?php

// Create nonce
add_action( 'init', function() {
    $nonce = wp_create_nonce( 'csp_nonce' );
    define( 'CSP_NONCE', $nonce );
} );

// Set security headers
add_action( 'send_headers', function() {
    header( "Strict-Transport-Security: max-age=31536000; includeSubDomains" );

    if ( defined( 'CSP_NONCE' ) && !is_admin() ) {
        header( "Content-Security-Policy: default-src 'none'; object-src 'none'; media-src 'self'; script-src 'self' 'nonce-" . CSP_NONCE . "' blob: https://ajax.googleapis.com https://ams.wpml.org; style-src 'self' 'unsafe-inline' https://ams.wpml.org; img-src 'self' data: https://ps.w.org; font-src 'self' data:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; connect-src 'self' https://yoast.com https://ams.wpml.org; frame-src 'self' blob:;" );
    } else {
        header( "Content-Security-Policy: default-src 'none'; object-src 'none'; media-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://ajax.googleapis.com https://ams.wpml.org; style-src 'self' 'unsafe-inline' https://ams.wpml.org; img-src 'self' data: https://ps.w.org; font-src 'self' data:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; connect-src 'self' https://yoast.com https://ams.wpml.org; frame-src 'self' blob:;" );
    }

    header( "X-XSS-Protection: 1; mode=block" );
    header( "X-Content-Type-Options: nosniff" );
    header( "Referrer-Policy: strict-origin-when-cross-origin" );
    header( "Feature-Policy: accelerometer 'none'; camera 'none'; geolocation 'none'; gyroscope 'none'; magnetometer 'none'; microphone 'none'; payment 'none'; usb 'none';" );
}, 1 );

add_action( 'template_redirect', function() {
    ob_start( function( $output ) {
        $output = preg_replace_callback( '#<script.*?\>#', function( $matches ) {
            return str_replace( '<script', '<script nonce="' . CSP_NONCE . '"', $matches[0] );
        }, $output );

        $output = preg_replace_callback( '#<style.*?\>#', function( $matches ) {
            return str_replace( '<style', '<style nonce="' . CSP_NONCE . '"', $matches[0] );
        }, $output );

        return $output;
    } );
} );

// Check style-tags
add_filter( 'style_loader_tag', function( $tag ) {
    // If csp nonce given
    if ( defined( 'CSP_NONCE' ) ) {
        return str_replace( '<link ', '<link nonce="' . CSP_NONCE . '" ', $tag );
    }

    return $tag;
} );