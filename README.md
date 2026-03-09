# PropVisionX-Homepage

## wp-config.php
Bitte folgendes in der wp-config ergänzen:

```
define( 'DOMAIN_CURRENT_SITE', 'OWN_DOMAIN_WITHOUT_PROTOCOL' );

$propvisionx_config = dirname( __FILE__ ) . '/wp-config-propvisionx.php';
if ( is_readable( $propvisionx_config ) ) {
    require_once( $propvisionx_config );
}
```

Und evtl. auf den Tabellen-Präfix achten: `$table_prefix = 'pvX_';`