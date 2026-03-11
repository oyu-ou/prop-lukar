/*****************************************************
 * COOKIE CONSENT MAIN CONFIGURATION
 *
 * Used consent tools:
 * - https://github.com/orestbida/cookieconsent/tree/v3.1.0
 * - https://github.com/orestbida/iframemanager/tree/v1.3.0
 */


/*****************************************************
 * BASE CUSTOMER SPECIFIC CONFIGURATION
 *
 * Following information are used within service descriptions
 */

// Available languages
let availableLang = ['de', 'en'];

// Define customer website
let customerWebsite = {
    de: 'propvision-rem.com',
    en: 'propvision-rem.com/en'
};

// Define privacy link
let privacyLink = {
    de: '<a href="/datenschutz" title="Zur Datenschutzerklärung" target="_blank">Datenschutzerklärung</a>',
    en: '<a href="/privacy"     title="Go to privacy policy" target="_blank">privacy policy</a>',
}

let companyName = {
    de: 'PropVisionX GmbH, Keithstr. 2/4, 10787 Berlin',
    en: 'PropVisionX GmbH, Keithstr. 2/4, 10787 Berlin',
}

let companyGDPR = {
    de: 'info@propvision-rem.com',
    en: 'info@propvision-rem.com'
}

let consentModal = {
    title: {
        de: 'Wir respektieren Ihre Privatsphäre',
        en: 'We respect your privacy'
    },
    description: {
        de: `
              Die Webseite ${customerWebsite.de} verwendet Cookies. Hierbei handelt es sich sowohl um technisch notwendige Cookies,
              die nicht abgelehnt werden können, als auch um Cookies von Dritten zum Sammeln und Auswerten von Daten,
              mittels derer wir die Nutzung unserer Website statistisch auswerten und Videos einbinden. Hierbei werden Daten von
              Websitebesuchern erfasst, die teilweise auch einen Personenbezug haben.
              Teilweise werden Daten dabei auch mit unseren Partnern geteilt. 
              Bei bestimmten Cookies kann ein Drittstaatentransfer stattfinden. Sie können das Setzen von nicht
              technisch notwendigen Cookies erlauben, ablehnen oder bearbeiten, indem sie die Schaltflächen unten betätigen.
              Mit Klick auf die hellgrau-unterlegten Flächen erhalten Sie weitere umfassende Informationen
              zu den verwendeten Cookies.
              Die Cookie-Einstellungen können Sie jederzeit mit Wirkung für die Zukunft in dem entsprechenden Link „Cookie-Einstellungen ändern“
              am Ende der Website ändern.`,
        en: `
              The website ${customerWebsite.en} uses cookies. This includes both technically necessary cookies, which cannot be rejected,
              and third-party cookies used to collect and evaluate data, which we use to evaluate our website statistically and embed videos.
              In some cases, data is also shared with our partners. 
              Data relating to website visitors is collected, some of which is personal data. In the case of certain cookies,
              data may be transferred to non-EU states. You can allow, reject or alter the setting of cookies that are not t
              echnically necessary by clicking the button below. Click on the buttons with a light-grey background for
              detailed information on the cookies used.
              You can change the cookie settings at any time with future effect by clicking the ‘Change cookie settings’ link at the bottom of the website.
              `,
    },
    acceptAllBtn: {
        de: 'Alle zulassen',
        en: 'Allow all'
    },
    acceptNecessaryBtn: {
        de: 'Nur technisch notwendige Cookies zulassen',
        en: 'Allow only technically necessary cookies',
    },
    showPreferencesBtn: {
        de: 'Cookie-Einstellungen',
        en: 'Cookie settings'
    },
};

let preferencesModal = {
    title: {
        de: 'Cookie-Einstellungen',
        en: 'Cookie settings'
    },
    acceptAllBtn: {
        de: 'Alle zulassen',
        en: 'Allow all',
    },
    acceptNecessaryBtn: {
        de: 'Nur technisch notwendige Cookies zulassen',
        en: 'Allow only technically necessary cookies',
    },
    savePreferencesBtn: {
        de: 'Einstellungen speichern',
        en: 'Save settings',
    },
    closeIconLabel: {
        de: 'Schließen',
        en: 'Close',
    },
};

let preferencesModalSections = {
    baseHeader : {
        name: {
            de: 'Name',
            en: 'Name',
        },
        description: {
            de: 'Beschreibung',
            en: 'Description',
        },
        expiration: {
            de: 'Speicherdauer',
            en: 'Expiration',
        },
    },
    sections: {
        // Main section
        main: {
            description: {
                de: `
                      Die Website ${customerWebsite.de} verwendet Cookies. Hierbei handelt es sich sowohl um technisch notwendige Cookies,
                      die nicht abgelehnt werden können, als auch um Cookies von Dritten zum Sammeln und Auswerten von Daten,
                      mittels derer wir die Nutzung unserer Website statistisch auswerten und Videos einbinden. Hierbei werden Daten von
                      Websitebesuchern erfasst, die teilweise auch einen Personenbezug haben.
                      Teilweise werden Daten dabei auch mit unseren Partnern geteilt. 
                      Bei bestimmten Cookies kann ein Drittstaatentransfer stattfinden. Sie können das Setzen von nicht
                      technisch notwendigen Cookies erlauben, ablehnen oder bearbeiten, indem sie die Schaltflächen unten betätigen.
                      Mit Klick auf die hellgrau-unterlegten Flächen erhalten Sie weitere umfassende Informationen
                      zu den verwendeten Cookies.
                      Die Cookie-Einstellungen können Sie jederzeit mit Wirkung für die Zukunft in dem entsprechenden Link „Cookie-Einstellungen ändern“
                      am Ende der Website ändern.`,
                en: `
                      The website ${customerWebsite.en} uses cookies. This includes both technically necessary cookies, which cannot be rejected,
                      and third-party cookies used to collect and evaluate data, which we use to evaluate our website statistically,
                      and embed videos
                      In some cases, data is also shared with our partners. 
                      Data relating to website visitors is collected, some of which is personal data. In the case of certain cookies,
                      data may be transferred to non-EU states. You can allow, reject or alter the setting of cookies that are not t
                      echnically necessary by clicking the button below. Click on the buttons with a light-grey background for
                      detailed information on the cookies used.
                      You can change the cookie settings at any time with future effect by clicking the ‘Change cookie settings’ link at the bottom of the website.`,
            }
        },
    },
};



/*****************************************************
 * CONSENT OVERLAY CONFIGURATION
 *
 * https://cookieconsent.orestbida.com/
 */

// Define default cookie settings
let cookie = {
    path                : '/',
    domain              : window.location.hostname,
    sameSite            : 'Lax',
    name                : 'propvision-rem-cookie-consent',
    expiresAfterDays    : '30'
};

// Define base categories
let categories = {};

// Define base configurations
let base = {
    // TODO: Add description as comment for each option
    auto_language           : true,
    pageScripts             : true,
    autoClearCookies        : true,
    disablePageInteraction  : false,
}

// Define gui options => https://cookieconsent.orestbida.com/advanced/ui-customization.html
let guiOptions = {
    consentModal: {
        layout              : 'box inline',
        position            : 'bottom right',
        equalWeightButtons  : true,
        flipButtons         : false
    },
    preferencesModal: {
        layout              : 'box',
        position            : 'bottom right',
        equalWeightButtons  : true,
        flipButtons         : false
    }
};

// Define default language settings
let language = {
    default      : 'de',
    autoDetect   : 'document',
    translations : {}
}



/*****************************************************
 *                                    HELPER FUNCTIONS
 *
 * NO MODIFICATIONS NECESSARY
 ***/

let defaultMergedConfiguration = {
    ...base,
    cookie      : cookie,
    categories  : categories,
    guiOptions  : guiOptions,
    language    : language,
}

function getConsentConfiguration(services) {
    // Get language key
    let lang = document.documentElement.lang;

    // Check for english
    if (lang === 'en-US') {
        lang = 'en';
    }

    if (!availableLang.includes(lang)) {
        lang = language.default;
    }

    // Add consent modal
    defaultMergedConfiguration.language.translations[lang] = {};
    let consentModalItem = {};
    for (let item in consentModal) {
        consentModalItem[item] = consentModal[item][lang];
    }
    defaultMergedConfiguration.language.translations[lang]['consentModal'] = consentModalItem;

    let preferencesModalItem = {};
    for (let item in preferencesModal) {
        preferencesModalItem[item] = preferencesModal[item][lang];
    }
    defaultMergedConfiguration.language.translations[lang]['preferencesModal'] = preferencesModalItem;


    defaultMergedConfiguration.language.translations[lang].preferencesModal['sections'] = [];
    defaultMergedConfiguration.language.translations[lang].preferencesModal.sections.push({description : preferencesModalSections.sections.main.description[lang]});

    let servicesIndex = services.length;
    for (let i = 0; i < servicesIndex; i++) {
        let service = window[services[i]];
        // Merge categories
        if (service.categories) {
            Object.assign(defaultMergedConfiguration.categories, defaultMergedConfiguration.categories, service.categories)
        }

        // Merge preferencesModal
        if (service.preferencesModal) {
            // Merge all preferencesModal information
            let section = {};
            for (let item in service.preferencesModal) {
                if (service.preferencesModal[item][lang] === undefined) {
                    section[item] = service.preferencesModal[item];
                } else {
                    section[item] = service.preferencesModal[item][lang];
                }
            }

            // Merge cookie table
            let headers = {};
            for (let header in preferencesModalSections.baseHeader) {
                headers[header] = preferencesModalSections.baseHeader[header][lang];
            }
            section['cookieTable'] = {
                headers: headers,
                body : []
            };

            if (service.cookieTable) {
                for (let item in service.cookieTable.body) {
                    let cookieItem = {}
                    for (let header in preferencesModalSections.baseHeader) {
                        cookieItem[header] = service.cookieTable.body[item][header][lang];
                    }
                    section.cookieTable.body.push(cookieItem)
                }
            }
            defaultMergedConfiguration.language.translations[lang].preferencesModal['sections'].push(section);
        }
    }
}

let defaultIframeManagerConfiguration = {
    autoLang: true
}

function getIframeManagerConfiguration(services) {
    // Prepare services
    defaultIframeManagerConfiguration['services'] = [];

    let servicesIndex = services.length;
    for (let i = 0; i < servicesIndex; i++) {
        let service = window[services[i]];

        // Add service to iframemanager configuration
        Object.assign(defaultIframeManagerConfiguration.services, defaultIframeManagerConfiguration.services, service.iframemanager);
    }

    defaultIframeManagerConfiguration.onChange = ({cookie, changedServices, eventSource}) => {
        if (eventSource.type === 'click') {
            // Check for current accepted services
            let currentAcceptedServices = CookieConsent.getUserPreferences().acceptedServices[eventSource.service];
            if (!currentAcceptedServices) {
                currentAcceptedServices = [];
            }

            // Accept service
            CookieConsent.acceptService([
                ...currentAcceptedServices,
                ...changedServices
            ], eventSource.service);
        }
    }
}


/**
 * Move subsection description under cookie table
 */
function moveSubDescription() {
    let subSectionDescriptions = document.getElementsByClassName('cc-subsection-wrapper');

    if (subSectionDescriptions.length > 0) {
        // Remove event
        window.removeEventListener('cc:onModalShow', moveSubDescription);

        // Move all subsection descriptions
        for (let i= 0; i < subSectionDescriptions.length; i++) {
            subSectionDescriptions[i].parentNode.parentNode.append(subSectionDescriptions[i]);
        }
    }
}

/**
 * Move subsection description under cookie table
 */
window.addEventListener('cc:onModalShow', moveSubDescription);


