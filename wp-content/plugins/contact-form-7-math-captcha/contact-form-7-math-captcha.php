<?php
/**
 * Plugin Name: Contact Form 7 Math Captcha
 * Description: Adds an encrypted math captcha field to Contact Form 7
 * Version: 1.0
 * Author: sp@iconate.de
 */

// Load language files of this plugin
add_action( 'plugins_loaded', function() {
    load_plugin_textdomain( 'contact-form-7-math-captcha', false, 'contact-form-7-math-captcha/languages/' );
} );

// Add Encrypted Math Captcha field to Contact Form 7
add_action( 'wpcf7_init', function() {
    wpcf7_add_shortcode( 'encmathcaptcha', function() {
        // Generate random numbers for the captcha
        $num1 = rand( 1, 10 );
        $num2 = rand( 1, 10 );

        // Calculate the answer
        $answer = $num1 + $num2;

        // Encrypt the answer
        $iv_len           = openssl_cipher_iv_length( 'AES-256-CBC' );
        $iv               = openssl_random_pseudo_bytes( $iv_len );
        $raw_ciphertext   = openssl_encrypt( $answer, 'AES-256-CBC', AUTH_KEY, OPENSSL_RAW_DATA, $iv );
        $encrypted_answer = base64_encode( $iv . $raw_ciphertext );

        // Get language entry for task
        $taskLanguage = sprintf(
            __( 'Add %d with %d =', 'contact-form-7-math-captcha' ),
            $num1,
            $num2
        );

        // HTML output for the captcha field
        $html = sprintf(
            '<span class="wpcf7-form-control-wrap enc-math-captcha">' . $taskLanguage . '
                    <input type="text" name="enc-math-captcha" value="" size="40" class="wpcf7-form-control wpcf7-text" aria-required="true" aria-invalid="false">
                    <input type="hidden" name="enc-math-captcha-answer" value="%s">
                </span>
            ',
            $encrypted_answer,
        );

        // HTML output for time start
        $html .= '<input type="hidden" name="enc-math-time-start" value="' . time() . '">';

        return $html;
    } );
} );

// Validate Encrypted Math Captcha field
add_filter( 'wpcf7_validate_encmathcaptcha', function( $result, $tag ) {
    $name = 'enc-math-captcha';

    $tag->name = $name;
    $value = isset( $_POST[$name] ) ? intval( $_POST[$name] ) : null;
    $encrypted_answer = $_POST['enc-math-captcha-answer'] ?? null;

    // Decrypt the answer
    $data             = base64_decode($encrypted_answer);
    $iv_len           = openssl_cipher_iv_length('AES-256-CBC');
    $iv               = substr($data, 0, $iv_len);
    $raw_ciphertext   = substr($data, $iv_len);
    $decrypted_answer = openssl_decrypt($raw_ciphertext, 'AES-256-CBC', AUTH_KEY, OPENSSL_RAW_DATA, $iv);

    if ( $value !== false && $value != $decrypted_answer ) {
        $result->invalidate( $tag, __( 'Incorrect answer. Please try again.', 'contact-form-7-math-captcha' ) );
    }

    return $result;
}, 10, 2 );

// Add filter for spam of contact form 7
add_filter( 'wpcf7_spam', function( bool $spam, ?WPCF7_Submission $submission = null ) {
    // Check if this submission already marked as spam
    if ( $spam ) {
        return true;
    }

    // Get current form of contact form 7 and get all form tags
    $contact_form_7_form = WPCF7_ContactForm::get_current();
    $form_tags = $contact_form_7_form->scan_form_tags();

    // Go through all form tags
    $mathFieldNames = [];
    foreach ( $form_tags as $tag ) {
        // Check for own type
        if ( $tag->type === 'encmathcaptcha' ) {
            $mathFieldNames[] = $tag->name;
        }
    }

    // Check if form has a math captcha
    if ( count( $mathFieldNames ) > 0 ) {
        // Check if fields are requested and not empty
        if ( isset($_POST['enc-math-captcha']) && isset( $_POST['enc-math-captcha-answer'] ) && isset( $_POST['enc-math-time-start'] )
            && $_POST['enc-math-captcha'] !== '' && $_POST['enc-math-captcha-answer'] !== '' && $_POST['enc-math-time-start'] !== '' ) {
            // Check time, that submit is not too fast
            if ( $_POST['enc-math-time-start'] + 5 > time() ) {
                // If a submission given
                if ( $submission !== null ) {
                    // Add entry to spam log
                    $submission->add_spam_log( [
                        'agent' => 'math-captcha',
                        'reason' => __( 'The math captcha has detected a too fast submission!', 'contact-form-7-math-captcha' ),
                    ] );
                }

                return true;
            }
        } else {
            // If a submission given
            if ( $submission !== null ) {
                // Add entry to spam log
                $submission->add_spam_log( [
                    'agent' => 'math-captcha',
                    'reason' => __( 'No correct math captcha fields found in the request!', 'contact-form-7-math-captcha' ),
                ] );
            }

            return true;
        }
    }

    return false;
}, 10, 2 );
