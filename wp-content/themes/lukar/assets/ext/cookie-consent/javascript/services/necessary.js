var Necessary = {
    categories : {
        necessary: {
            enabled: true,      // this category is enabled by default
            readOnly: true      // this category cannot be disabled
        }
    },
    preferencesModal : {
        title: {
            de: 'Technisch notwendige Cookies',
            en: 'technically necessary cookies',
        },
        description: {
            de: `
                Diese Cookies werden für die Funktionalität dieser Webseite benötigt.
                Ohne diese Cookies würde die Seite nicht richtig funktionieren.
                <br />
                <br />
                <strong>Rechtsgrundlage</strong>
                <br />
                Für das setzen dieser technisch notwendigen Cookies ist § 25 Abs. 2 Nr. 2 TTDSG die Rechtsgrundlage, da diese unbedingt erforderlich für das Funktionieren dieser Website sind.
                Für eine gegebenenfalls stattfindende anschließende weitere Verarbeitung von personenbezogenen Daten sind berechtigte Interessen gemäß
                Art. 6 Abs. 1 S. 1 lit f DSGVO die Rechtsgrundlage.

                <div class="cc-subsection-wrapper">
                    <div class="cc-subsection-item">
                        <strong>Verarbeitendes Unternehmen</strong>
                        <span>
                            ${companyName.de}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Weitergabe an Drittländer</strong>
                        <span>
                        Die erhobenen Daten werden nicht weitergegeben.
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Empfänger der erhobenen Daten</strong>
                        <span>
                            Mitarbeiter der ${companyName.de}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Erhobene Daten</strong>
                        <span>
                            Diese Liste enthält alle (persönlichen) Daten, die von oder durch die Nutzung dieses Dienstes gesammelt werden.
                            <ul>
                                <li>Opt-in- und Opt-out-Daten</li>
                                <li>Geräteinformationen</li>
                                <li>Benutzereinstellungen</li>
                                <li>IP-Adresse</li>
                                <li>Referrer-URL</li>
                            </ul>
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Eingesetzter Auftragsverarbeiter gem. Art. 28 DSGVO</strong>
                        <span>
                            Nachfolgend finden Sie die E-Mail-Adresse der/s Datenschutzbeauftragten des verarbeitenden Unternehmens:
                            ${companyGDPR.de}
                        </span>
                    </div>
                </div>`,
            en: `
                Technically necessary cookies are needed to ensure the functionality of the website. Without these cookies, the website would not function correctly.
                <br />
                <strong>Legal basis</strong>
                <br />
                Section 25(2) no. 2 TTDSG (German Telecommunications Telemedia Data Protection Act) is the legal basis for setting cookies that
                are technically necessary, as they are essential for the correct functioning of this website.
                For any subsequent additional processing of personal data, the legal basis is legitimate interests pursuant to Art. 6(1)(f) GDPR.

                <div class="cc-subsection-wrapper">
                    <div class="cc-subsection-item">
                        <strong>Processing company</strong>
                        <span>
                            ${companyName.en}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Transfer of personal data to non-EU countries </strong>
                        <span>
                        The data collected is not transferred.
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Recipients of the data collected</strong>
                        <span>
                            Employees of ${companyName.en}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Data collected</strong>
                        <span>
                            This list contains all (personal) data that is collected as the direct or indirect result of your use of this service.
                            <ul>
                                <li>Opt-in and opt-out data</li>
                                <li>Device information</li>
                                <li>User settings</li>
                                <li>IP address</li>
                                <li>Referrer URL</li>
                            </ul>
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Processor used pursuant to Art. 28 GDPR </strong>
                        <span>
                            The email address of the data protection officer of the processing company is as follows:
                            ${companyGDPR.en}
                        </span>
                    </div>
                </div>`,
        },
        linkedCategory : 'necessary',
        toggle: {
            value    : 'necessary',
            enabled  : true,
            readonly : true
        },
    },
    cookieTable : {
        body: {
            cookie_consent : {
                name        : {
                    de: 'cc_cookie_consent',
                    en: 'cc_cookie_consent',
                },
                expiration  : {
                    de: '14 Tage',
                    en: '14 days',
                },
                description : {
                    de: 'Wir speichern Ihre Cookie-Einstellungen.',
                    en: 'We save your cookie settings.',
                },
            }
        }
    }
};
