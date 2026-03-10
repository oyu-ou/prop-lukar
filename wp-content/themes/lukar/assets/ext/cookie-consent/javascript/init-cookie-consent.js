/**
 * Initialize Cookie Consent Tool
 *
 * Therefore, the following files are necessary
 *  - config.js
 */

// Need to be registered as first
const im = iframemanager();

// Prepare consent configuration for each named service
getConsentConfiguration(['Necessary', 'CC_Matomo']);

// Prepare iFrame manager configuration for each named service (only who needs iframe management)
//getIframeManagerConfiguration([]);

// Run iFrame manager with service configurations
im.run(defaultIframeManagerConfiguration);

// Init cookie consent
let cc = CookieConsent;

// Run cookie consent with configuration
cc.run(defaultMergedConfiguration);
