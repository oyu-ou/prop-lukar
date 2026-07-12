<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the web site, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * Localized language
 * * ABSPATH
 *
 * @link https://wordpress.org/support/article/editing-wp-config-php/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'db' );

/** Database username */
define( 'DB_USER', 'db' );

/** Database password */
define( 'DB_PASSWORD', 'db' );

/** Database hostname */
define( 'DB_HOST', 'db' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',          '-dHPdXWX~FXO$2$}.$UjyW!;HD{euKw`I#^YW3`wVi/MNfb0O^<$:l3g(fd4f($n' );
define( 'SECURE_AUTH_KEY',   'MbcfF8#PyHp>bFD<2Tb_aG,+0U|-0,uvyPMa/D}oP)*AM)6V=/^vdv?TkfZrK0nz' );
define( 'LOGGED_IN_KEY',     'hOcwAHMAoxP[#,KwmO{NbF#$vRWPqJRWl_0HS{+YQ@X*fj.&l;-`KS#Q5u#5q3$Z' );
define( 'NONCE_KEY',         '0}w;9~=L7t07#blVZWKl#qd3+^pZP2T!%07*8Xtv=N^j|:ofX?MR5+G]H/.P/zn!' );
define( 'AUTH_SALT',         '}?bekYl7uM#gVo%*U1dYb#QQmX% 2VZ4S.l]4.^kn8;}NnF(cgm{mG(.~L>5p{2K' );
define( 'SECURE_AUTH_SALT',  '0)8 ^on 4@`#dji&-b9[O:LdXJDJlJk9,8NmWV:`Qj6%hm-qO8xf2Z@k>@Ce4DKe' );
define( 'LOGGED_IN_SALT',    'J0@X5=u@DpDLdS,k,[jsUofS~u]_42uy0.x p6OiXH08@l4/)$/Nn&,t{+OCcmlL' );
define( 'NONCE_SALT',        'W@aK?{saQak$b >(./U:M,S%G=sztD({9UCo1:{e$#Q<KZ5GvB PF~VfIAJ,~zZT' );
define( 'WP_CACHE_KEY_SALT', '<tCWc[qJ<>4rqeIg^Pk.P@1?z9QuQ#litWp.FgA+-!/mVyc0at>n1Nylh/<dk}u/' );


/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix = 'pvX_';


/* Add any custom values between this line and the "stop editing" line. */



/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://wordpress.org/support/article/debugging-in-wordpress/
 */
if ( ! defined( 'WP_DEBUG' ) ) {
	define( 'WP_DEBUG', false );
}


define('DOMAIN_CURRENT_SITE', 'propvisionx.ddev.site');

$propvisionx_config = dirname( __FILE__ ) . '/wp-config-propvisionx.php';
if ( is_readable( $propvisionx_config ) ) {
    require_once( $propvisionx_config );
}

$local_config = dirname( __FILE__ ) . '/wp-config-local.php';
if ( is_readable( $local_config ) ) {
    require_once( $local_config );
}

/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
