/*****************
 * HOW TO INCLUDE TRACKING SCRIPT
 *
 * Include following script in your page:
 *
 * <!-- Matomo -->
 * <script type="text/plain" data-category="matomo">
 * 	  var _paq = window._paq = window._paq || [];
 * 	  // tracker methods like "setCustomDimension" should be called before "trackPageView" //
 * 	  _paq.push(['trackPageView']);
 * 	  _paq.push(['enableLinkTracking']);
 * 	  (function() {
 * 		var u="<YOUR_MATOMO_URL>";
 * 		_paq.push(['setTrackerUrl', u+'matomo.php']);
 * 		_paq.push(['setSiteId', '1']);
 * 		var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
 * 		g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
 * 	  })();
 * 	</script>
 * 	<!-- End Matomo Code -->
 *
 *  Adapt "<YOUR_MATOMO_URL>" like "//matomo.example.com"
 */

var CC_Matomo = {
	categories: {
		matomo : {
			enabled: false,
			readOnly: false,
			// Delete specific cookies when the user opts-out of this category
			autoClear: {
				cookies: [
					// TODO: Update cookie list
					{name: /^(_pk_id.(a-Z0-9)*.(a-Z0-9)*)/},
					{name: /^(_pk_ref.(a-Z0-9)*.(a-Z0-9)*)/},
					{name: /^(_pk_ses.(a-Z0-9)*.(a-Z0-9)*)/},
				],
				reloadPage: true
			}
		}
	},
	preferencesModal: {
		title: {
			de: 'Matomo',
			en: 'Matomo',
		},
		description: {
			de: `
                <u>Zweck der Verarbeitung</u>
                <br />
                Der von uns selbst gehostete Dienst Matomo analysiert über Cookies die Nutzung unserer Website, erstellt Statistiken und ermöglicht uns,
                die Website benutzerfreundlicher zu gestalten. Hierfür werden Cookies auf Ihrem Endgerät gespeichert
                und die gesammelten Informationen an unseren Webserver übertragen.
                <br />
                <div class="cc-subsection-wrapper">
                    <div class="cc-subsection-item">
                        <strong>Verarbeitendes Unternehmen</strong>
                        <span>
                            ${companyName.de}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Erhobene Daten</strong>
                        <span>
                            Diese Liste enthält alle (personenbezogenen) Daten, die von dem Dienst oder durch die Nutzung dieses Dienstes gesammelt werden.
                            <ul>
                                <li>Geräteinformationen</li>
                                <li>IP-Adresse</li>
                                <li>Referrer-URL</li>
                                <li>Standort</li>
                                <li>Nutzungsdaten</li>
                                <li>Besuchte Unterseiten</li>
                            </ul>
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Rechtsgundlage</strong>
                        <span>
                        Einwilligung. Für das Setzen von Cookies und anderen Trackern und die damit verbundenen
                        Datenverarbeitungen ist die Einwilligung gemäß § 25 Abs. 1 S. 1 TTDSG die Rechtsgrundlage.
                        Für eine gegebenenfalls stattfindende anschließende weitere Verarbeitung von personenbezogenen Daten
                        ist die Einwilligung gemäß Art. 6 Abs. 1 S. 1 lit a DSGVO die Rechtsgrundlage.
                        Die Einwilligungen werden hier gebündelt eingeholt.
                        Die Speicherung der o.g. Daten und in Ihrem Browser gesetzten Cookies und die damit
                        verbundene Datenverarbeitung erfolgt nur, wenn Sie darin Ihre freiwillige und widerrufbare
                        Einwilligung erteilt haben.
                        Der Widerruf der Einwilligung wirkt sich nicht mehr auf die Rechtmäßigkeit des bis zum
                        Widerruf erfolgten Zugriffs bzw. der bis dahin erfolgten Speicherung aus.
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Eingesetzter Auftragsverarbeiter gem. Art. 28 DSGVO</strong>
                        <span>
                            Nachfolgend finden Sie die E-Mail-Adresse der/s Datenschutzbeauftragten des verarbeitenden Unternehmens:
                            ${companyGDPR.de}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Empfänger der erhobenen Daten</strong>
                        <span>
                            Mitarbeiter der ${companyName.de}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Weitergabe an Drittländer</strong>
                        <span>
                        Es werden keinerlei Daten an Dritte weitergegeben und das Serversystem wird ausschließlich in
                        Mitgliedsstaaten der Europäischen Union betrieben.
                        </span>
                    </div>
                </div>`,
			en: `
                <u>Purpose of the processing</u>
                <br />
                Our self-hosted Matomo uses cookies to analyse the use of our website, generates statistics and enables
                us to make the website more user-friendly. For this purpose, cookies are saved on your device and
                the information collected is transferred to our web servers.
                <br />
                <div class="cc-subsection-wrapper">
                    <div class="cc-subsection-item">
                        <strong>Processing company</strong>
                        <span>
                            ${companyName.en}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Data collected</strong>
                            <span>
                            This list contains all (personal) data collected by the service or through the use of this service.
                            <ul>
                                <li>Device information</li>
                                <li>IP address</li>
                                <li>Referrer URL</li>
                                <li>Location</li>
                                <li>Usage data</li>
                                <li>Subpages visited</li>
                            </ul>
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Legal basis</strong>
                        <span>
                            Consent. For the setting of cookies and other trackers and the related data processing,
                            the legal basis is consent pursuant to
                            section 25(1)(1) TTDSG (German Telecommunications Telemedia Data Protection Act).
                            For any subsequent additional processing of personal data, the legal basis is consent
                            pursuant to Art. 6(1)(a) GDPR. The various types of consent are obtained as a combined unit.
                            The saving of the above-mentioned data and the cookies set in your browser and the related
                            data processing are only performed if you have given voluntary consent, which you
                            can also withdraw. Withdrawing your consent does not affect the lawfulness of the access to,
                            or saving of, data that was performed up until the withdrawal was issued.
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Recipients of the collected data</strong>
                        <span>
                            Employees of ${companyName.en}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Processor used pursuant to Art. 28 GDPR </strong>
                        <span>
                        The email address of the data protection officer of the processing company is as follows:
                        ${companyGDPR.en}
                        </span>
                    </div>

                    <div class="cc-subsection-item">
                        <strong>Transfer of personal data to non-EU countries </strong>
                        <span>
                            No data is passed on to third parties and the server system is operated exclusively in
                            member states of the European Union.
                        </span>
                    </div>
                </div>`,
		},
		linkedCategory : 'matomo',
		toggle         : {
			value    : 'matomo',
			enabled  : false,
			readonly : false
		},
	},
	cookieTable: {
		body: {
			_pk_id : {
				name: {
					de: '_pk_id*',
					en: '_pk_id*',
				},
				description: {
					de: 'Dient zur Speicherung einiger Details über den Benutzer, wie z. B. der eindeutigen Besucher-ID.',
					en: 'Used to store a few details about the user such as the unique visitor ID.',
				},
				expiration: {
					de: '13 Monate',
					en: '13 months',
				},
			},
			_pk_ref : {
				name: {
					de: '_pk_ref*',
					en: '_pk_ref*',
				},
				description: {
					de: `Wird verwendet, um die Attributionsinformationen zu speichern, d. h. den Referrer, der ursprünglich zum Besuch der Website verwendet wurde.`,
					en: `Used to store the attribution information, the referrer initially used to visit the website.`,
				},
				expiration: {
					de: '6 Monate',
					en: '6 months',
				},
			},
			_pk_ses: {
				name: {
					de: '_pk_ses*',
					en: '_pk_ses*',
				},
				description: {
					de: `Kurzlebiges Cookie, das zur vorübergehenden Speicherung von Daten für den Besuch verwendet wird.`,
					en: `Short lived cookie used to temporarily store data for the visit.`,
				},
				expiration: {
					de: '30 Minuten',
					en: '30 minutes',
				},
			},
			matomo_sessid: {
				name: {
					de: 'MATOMO_SESSID',
					en: 'MATOMO_SESSID',
				},
				description: {
					de: `Dieses Cookie enthält keine Daten, die zur Identifikation von Besuchern verwendet werden kann und kann als „Essentiell“ eingestuft werden.`,
					en: `This cookie doesn’t contain any data used to identify visitors and is considered an “Essential” cookie.`,
				},
				expiration: {
					de: 'diese Session',
					en: 'this session',
				},
			},
			shown_matomo: {
				name: {
					de: 'shown_matomo',
					en: 'shown_matomo',
				},
				description: {
					de: `Funktionales cookie.`,
					en: `Functional cookie.`,
				},
				expiration: {
					de: '90 Tage',
					en: '90 days',
				},
			},
			session: {
				name: {
					de: 'session',
					en: 'session',
				},
				description: {
					de: `Zum anderen nutzen wir „permanente Cookies“, um Informationen über Besucher festzuhalten, die wiederholt auf eine unserer Internetseiten zugreifen. Der Zweck des Einsatzes dieser Cookies besteht darin, Ihnen eine optimale Benutzerführung anbieten zu können sowie Sie wiederzuerkennen und Ihnen bei wiederholter Nutzung eine erneute Anmeldung zu ersparen. Der Inhalt eines permanenten Cookies beschränkt sich auf eine Identifikationsnummer. Name, IP-Adresse etc. werden nicht gespeichert. Eine Einzelprofilbildung über Ihr Nutzungsverhalten findet nicht statt.`,
					en: `We use "permanent cookies" to record information about visitors who repeatedly access one of our websites. The purpose of the use of these cookies is to be able to offer you an optimal user experience as well as to recognize you and to save you from having to log in again in case of repeated use. The content of a permanent cookie is limited to an identification number. Name, IP address etc. are not stored. An individual profiling of your usage behavior does not take place.`,
				},
				expiration: {
					de: 'diese Session',
					en: 'this session',
				},
			},
		}
	}
};
