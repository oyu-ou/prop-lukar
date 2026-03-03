const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

module.exports = {
    ...defaultConfig,
    entry: {
        // Editor bundles (JS + editor CSS)
        'navigation-text/index':      path.resolve( __dirname, 'src/navigation-text/index.js' ),
        'navigation-text-item/index': path.resolve( __dirname, 'src/navigation-text-item/index.js' ),
        // Frontend CSS as a separate entry so wp-scripts emits the file
        'navigation-text/style-index': path.resolve( __dirname, 'src/navigation-text/style-index.css' ),
    },
    output: {
        ...defaultConfig.output,
        path: path.resolve( __dirname, 'build' ),
    },
};
