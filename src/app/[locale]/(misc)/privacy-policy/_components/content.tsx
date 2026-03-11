"use client"

import { useParams } from 'next/navigation';

const Content = () => {
    const params = useParams();
    const locale = (params?.locale as string) || 'en';

    if (locale === 'nl') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Privacybeleid</h1>
                    <p className="mb-4">Ingangsdatum: 26 mei 2025</p>
                    <p>
                        Bij De Vries Marine (handelend onder de naam MarinePartSystem) respecteren wij uw privacy en zetten wij ons in om uw persoonlijke gegevens te beschermen. Dit Privacybeleid legt uit hoe wij uw gegevens verzamelen, gebruiken en beschermen wanneer u marinepartsystem.com bezoekt of daar een aankoop doet.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Informatie Die Wij Verzamelen</h2>
                    <p className="mb-4">Wij verzamelen de volgende soorten informatie:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Persoonlijke Identificatiegegevens:</strong> Naam, e-mailadres, telefoonnummer, factuur- en verzendadressen.</li>
                        <li><strong>Betalingsinformatie:</strong> Gegevens met betrekking tot betalingsverwerking via Mollie Payments, inclusief iDEAL, PayPal, creditcards en andere.</li>
                        <li><strong>Technische Informatie:</strong> IP-adressen, browsertype, verwijzende pagina's en tijd doorgebracht op de site.</li>
                        <li><strong>Cookies & Trackinggegevens:</strong> Informatie over uw surfgedrag, inclusief bezochte pagina's, frequentie van bezoeken en interacties met onze website.</li>
                        <li><strong>Marketinggegevens:</strong> Informatie die u verstrekt bij het aanmelden voor nieuwsbrieven, promotionele e-mails of herinneringen aan verlaten winkelwagentjes.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Hoe Wij Uw Informatie Gebruiken</h2>
                    <p className="mb-4">Uw gegevens worden gebruikt om:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Uw bestellingen te verwerken en uit te voeren.</li>
                        <li>Met u te communiceren over uw bestellingen en klantenservice.</li>
                        <li>Onze website te verbeteren en uw winkelervaring te personaliseren.</li>
                        <li>U marketing-e-mails te sturen, inclusief nieuwsbrieven, promoties en meldingen over verlaten winkelwagentjes.</li>
                        <li>Analyses en advertentiecampagnes uit te voeren via Google Analytics en Google Ads.</li>
                        <li>Te voldoen aan wettelijke verplichtingen.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Het Delen Van Uw Informatie</h2>
                    <p className="mb-4">Wij kunnen uw informatie delen met vertrouwde derden, waaronder:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Betalingsverwerkers:</strong> Mollie Payments om uw betalingen veilig te verwerken.</li>
                        <li><strong>Verzendproviders:</strong> DHL en PostNL om uw bestellingen te bezorgen.</li>
                        <li><strong>Analyse- en Advertentieproviders:</strong> Google Analytics en Google Ads om onze diensten en marketing te analyseren en te verbeteren.</li>
                        <li><strong>Marketing Service Providers:</strong> Voor e-mailmarketing en klantbetrokkenheid.</li>
                    </ul>
                    <p className="mt-4">
                        Alle derden zijn verplicht om uw informatie te beschermen en deze alleen te gebruiken als dat nodig is om hun diensten te verlenen.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies en Trackingtechnologieën</h2>
                    <p className="mb-4">Wij gebruiken cookies om:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Uw voorkeuren en inlogstatus te onthouden.</li>
                        <li>Sitegebruik en prestaties te analyseren via Google Analytics.</li>
                        <li>Gepersonaliseerde advertenties te leveren via Google Ads.</li>
                    </ul>
                    <p className="mt-4">
                        Door onze website te gebruiken, stemt u in met ons gebruik van cookies. U kunt cookies uitschakelen via uw browserinstellingen; sommige functies van de website werken echter mogelijk niet correct als cookies zijn uitgeschakeld.
                    </p>
                    <p className="mt-4">
                        We houden ook bij waar bezoekers de website voor het eerst bezoeken en vanaf welke pagina ze vertrekken. We bewaren deze informatie anoniem en deze is niet gekoppeld aan andere persoonlijke informatie.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Uw Privacyrechten</h2>
                    <p className="mb-4">Afhankelijk van uw locatie heeft u mogelijk rechten onder de toepasselijke wetgeving inzake gegevensbescherming, waaronder:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Toegang tot de persoonlijke gegevens die wij over u bewaren.</li>
                        <li>Verzoeken om correcties of verwijdering van uw persoonlijke gegevens.</li>
                        <li>Afmelden voor marketingcommunicatie.</li>
                        <li>Het beperken van of bezwaar maken tegen bepaalde gegevensverwerkingsactiviteiten.</li>
                    </ul>
                    <p className="mt-4">Om deze rechten uit te oefenen, kunt u contact met ons opnemen via:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>info@marinepartsystem.com</li>
                        <li>+31 682439981</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Verzending en Retourneren</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Verzendadres:</strong> Wij verzenden wereldwijd met DHL en PostNL.</li>
                        <li><strong>Retouradres:</strong> Retourneer goederen naar Ljipstrjitte 10, 9051 AS Stiens.</li>
                    </ul>
                    <p className="mt-4">Bezoek onze pagina Verzending & Retourneren voor gedetailleerde verzend- en retourbeleid.</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Wijzigingen in dit Privacybeleid</h2>
                    <p>
                        We kunnen dit beleid af en toe bijwerken om wijzigingen in onze praktijken of wettelijke vereisten te weerspiegelen. We raden u aan deze pagina regelmatig te bekijken.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact</h2>
                    <p className="mb-4">Als u vragen of opmerkingen heeft over dit Privacybeleid, neem dan contact op met:</p>
                    <p><strong>De Vries Marine</strong></p>
                    <ul className="list-none space-y-1">
                        <li>E-mail: info@marinepartsystem.com</li>
                        <li>Telefoon: +31 682439981</li>
                        <li>Adres: Seeaster 10, 9051 VG Stiens, Nederland</li>
                    </ul>
                </div>

                <p className="font-bold">Door onze website en diensten te gebruiken, stemt u in met dit Privacybeleid.</p>
            </div>
        );
    }

    if (locale === 'de') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Datenschutzerklärung</h1>
                    <p className="mb-4">Datum des Inkrafttretens: 26. Mai 2025</p>
                    <p>
                        Bei De Vries Marine (handelnd als MarinePartSystem) respektieren wir Ihre Privatsphäre und setzen uns für den Schutz Ihrer personenbezogenen Daten ein. Diese Datenschutzerklärung erläutert, wie wir Ihre Daten erfassen, verwenden und schützen, wenn Sie marinepartsystem.com besuchen oder dort einen Einkauf tätigen.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Informationen, die wir sammeln</h2>
                    <p className="mb-4">Wir erfassen die folgenden Arten von Informationen:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Persönliche Identifikationsdaten:</strong> Name, E-Mail-Adresse, Telefonnummer, Rechnungs- und Versandadressen.</li>
                        <li><strong>Zahlungsinformationen:</strong> Daten im Zusammenhang mit der Zahlungsabwicklung über Mollie Payments, einschließlich iDEAL, PayPal, Kreditkarten und andere.</li>
                        <li><strong>Technische Informationen:</strong> IP-Adressen, Browsertyp, verweisende Seiten und auf der Website verbrachte Zeit.</li>
                        <li><strong>Cookies & Tracking-Daten:</strong> Informationen über Ihr Surfverhalten, einschließlich besuchter Seiten, Häufigkeit der Besuche und Interaktionen mit unserer Website.</li>
                        <li><strong>Marketingdaten:</strong> Informationen, die Sie bei der Anmeldung für Newsletter, Werbe-E-Mails oder Erinnerungen an abgebrochene Warenkörbe angeben.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Wie wir Ihre Informationen verwenden</h2>
                    <p className="mb-4">Ihre Daten werden verwendet, um:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Ihre Bestellungen zu bearbeiten und auszuführen.</li>
                        <li>Mit Ihnen über Ihre Bestellungen und den Kundendienst zu kommunizieren.</li>
                        <li>Unsere Website zu verbessern und Ihr Einkaufserlebnis zu personalisieren.</li>
                        <li>Ihnen Marketing-E-Mails zu senden, einschließlich Newsletter, Werbeaktionen und Benachrichtigungen über abgebrochene Warenkörbe.</li>
                        <li>Analysen und Werbekampagnen über Google Analytics und Google Ads durchzuführen.</li>
                        <li>Gesetzliche Verpflichtungen einzuhalten.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Weitergabe Ihrer Informationen</h2>
                    <p className="mb-4">Wir können Ihre Informationen an vertrauenswürdige Dritte weitergeben, darunter:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Zahlungsabwickler:</strong> Mollie Payments zur sicheren Abwicklung Ihrer Zahlungen.</li>
                        <li><strong>Versanddienstleister:</strong> DHL und PostNL für die Zustellung Ihrer Bestellungen.</li>
                        <li><strong>Analyse- und Werbeanbieter:</strong> Google Analytics und Google Ads zur Analyse und Verbesserung unserer Dienstleistungen und unseres Marketings.</li>
                        <li><strong>Marketing-Dienstleister:</strong> Für E-Mail-Marketing und Kundenbindung.</li>
                    </ul>
                    <p className="mt-4">
                        Alle Dritten sind verpflichtet, Ihre Informationen zu schützen und sie nur so zu verwenden, wie es für die Erbringung ihrer Dienstleistungen erforderlich ist.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies und Tracking-Technologien</h2>
                    <p className="mb-4">Wir verwenden Cookies, um:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Ihre Präferenzen und Ihren Login-Status zu speichern.</li>
                        <li>Die Nutzung und Leistung der Website über Google Analytics zu analysieren.</li>
                        <li>Personalisierte Werbung über Google Ads zu schalten.</li>
                    </ul>
                    <p className="mt-4">
                        Durch die Nutzung unserer Website stimmen Sie der Verwendung von Cookies zu. Sie können Cookies über Ihre Browsereinstellungen deaktivieren; einige Funktionen der Website funktionieren jedoch möglicherweise nicht ordnungsgemäß, wenn Cookies deaktiviert sind.
                    </p>
                    <p className="mt-4">
                        Wir überwachen auch, wo Besucher die Website zum ersten Mal besuchen und von welcher Seite sie sie verlassen. Wir bewahren diese Informationen anonym auf und sie werden nicht mit anderen persönlichen Informationen verknüpft.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Ihre Datenschutzrechte</h2>
                    <p className="mb-4">Abhängig von Ihrem Standort haben Sie möglicherweise Rechte nach den geltenden Datenschutzgesetzen, einschließlich:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Zugriff auf die personenbezogenen Daten, die wir über Sie gespeichert haben.</li>
                        <li>Beantragung von Korrekturen oder Löschung Ihrer personenbezogenen Daten.</li>
                        <li>Abmeldung von Marketingmitteilungen.</li>
                        <li>Einschränkung der oder Widerspruch gegen bestimmte Datenverarbeitungsaktivitäten.</li>
                    </ul>
                    <p className="mt-4">Um diese Rechte auszuüven, kontaktieren Sie uns bitte unter:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>info@marinepartsystem.com</li>
                        <li>+31 682439981</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Versand und Rückgabe</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Versandadresse:</strong> Wir versenden weltweit mit DHL und PostNL.</li>
                        <li><strong>Rücksendeadresse:</strong> Senden Sie Waren an Ljipstrjitte 10, 9051 AS Stiens zurück.</li>
                    </ul>
                    <p className="mt-4">Ausführliche Versand- und Rückgabebedingungen finden Sie auf unserer Seite Versand & Rückgabe.</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Änderungen an dieser Datenschutzerklärung</h2>
                    <p>
                        Wir können diese Richtlinie gelegentlich aktualisieren, um Änderungen in unseren Praktiken oder rechtlichen Anforderungen widerzuspiegeln. Wir empfehlen Ihnen, diese Seite regelmäßig zu überprüfen.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Kontakt</h2>
                    <p className="mb-4">Wenn Sie Fragen oder Bedenken zu dieser Datenschutzerklärung haben, wenden Sie sich bitte an:</p>
                    <p><strong>De Vries Marine</strong></p>
                    <ul className="list-none space-y-1">
                        <li>E-Mail: info@marinepartsystem.com</li>
                        <li>Telefon: +31 682439981</li>
                        <li>Anschrift: Seeaster 10, 9051 VG Stiens, Niederlande</li>
                    </ul>
                </div>

                <p className="font-bold">Durch die Nutzung unserer Website und Dienste stimmen Sie dieser Datenschutzerklärung zu.</p>
            </div>
        );
    }

    if (locale === 'es') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Política de privacidad</h1>
                    <p className="mb-4">Fecha de entrada en vigor: 26 de mayo de 2025</p>
                    <p>
                        En De Vries Marine (que opera como MarinePartSystem), respetamos su privacidad y nos comprometemos a proteger su información personal. Esta Política de privacidad explica cómo recopilamos, utilizamos y protegemos sus datos cuando visita o realiza una compra en marinepartsystem.com.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Información que recopilamos</h2>
                    <p className="mb-4">Recopilamos los siguientes tipos de información:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Información de identificación personal:</strong> Nombre, dirección de correo electrónico, número de teléfono, direcciones de facturación y envío.</li>
                        <li><strong>Información de pago:</strong> Datos relacionados con el procesamiento de pagos a través de Mollie Payments, incluyendo iDEAL, PayPal, tarjetas de crédito y otros.</li>
                        <li><strong>Información técnica:</strong> Direcciones IP, tipo de navegador, páginas de referencia y tiempo de permanencia en el sitio.</li>
                        <li><strong>Cookies y datos de seguimiento:</strong> Información sobre su comportamiento de navegación, incluyendo las páginas visitadas, la frecuencia de las visitas y las interacciones con nuestro sitio web.</li>
                        <li><strong>Datos de marketing:</strong> Información que proporciona al registrarse para recibir boletines informativos, correos electrónicos promocionales o recordatorios de carritos abandonados.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Cómo utilizamos su información</h2>
                    <p className="mb-4">Sus datos se utilizan para:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Procesar y completar sus pedidos.</li>
                        <li>Comunicarnos con usted sobre sus pedidos y soporte al cliente.</li>
                        <li>Mejorar nuestro sitio web y personalizar su experiencia de compra.</li>
                        <li>Enviarle correos electrónicos de marketing, incluyendo boletines, promociones y notificaciones de carritos abandonados.</li>
                        <li>Realizar análisis y campañas publicitarias a través de Google Analytics y Google Ads.</li>
                        <li>Cumplir con las obligaciones legales.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Compartir su información</h2>
                    <p className="mb-4">Podemos compartir su información con terceros de confianza, incluyendo:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Procesadores de pago:</strong> Mollie Payments para procesar sus pagos de forma segura.</li>
                        <li><strong>Proveedores de envío:</strong> DHL y PostNL para entregar sus pedidos.</li>
                        <li><strong>Proveedores de análisis y publicidad:</strong> Google Analytics y Google Ads para analizar y mejorar nuestros servicios y marketing.</li>
                        <li><strong>Proveedores de servicios de marketing:</strong> Para marketing por correo electrónico y compromiso con el cliente.</li>
                    </ul>
                    <p className="mt-4">
                        Todos los terceros están obligados a proteger su información y solo utilizarla según sea necesario para proporcionar sus servicios.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies y tecnologías de seguimiento</h2>
                    <p className="mb-4">Utilizamos cookies para:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Recordar sus preferencias y estado de inicio de sesión.</li>
                        <li>Analizar el uso y el rendimiento del sitio a través de Google Analytics.</li>
                        <li>Ofrecer publicidad personalizada a través de Google Ads.</li>
                    </ul>
                    <p className="mt-4">
                        Al utilizar nuestro sitio web, usted acepta nuestro uso de cookies. Puede desactivar las cookies a través de la configuración de su navegador; sin embargo, es posible que algunas funciones del sitio web no funcionen correctamente si las cookies están desactivadas.
                    </p>
                    <p className="mt-4">
                        También monitorizamos dónde visitan por primera vez los visitantes el sitio web y desde qué página salen. Mantenemos esta información de forma anónima y no está vinculada a otra información personal.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Sus derechos de privacidad</h2>
                    <p className="mb-4">Dependiendo de su ubicación, puede tener derechos bajo las leyes de protección de datos aplicables, incluyendo:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Acceder a los datos personales que tenemos sobre usted.</li>
                        <li>Solicitar correcciones o la eliminación de sus datos personales.</li>
                        <li>Optar por no recibir comunicaciones de marketing.</li>
                        <li>Restringir u oponerse a ciertas actividades de procesamiento de datos.</li>
                    </ul>
                    <p className="mt-4">Para ejercer estos derechos, póngase en contacto con nosotros en:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>info@marinepartsystem.com</li>
                        <li>+31 682439981</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Envío y devoluciones</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Dirección de envío:</strong> Enviamos a todo el mundo a través de DHL y PostNL.</li>
                        <li><strong>Dirección de devoluciones:</strong> Devuelva los productos a Ljipstrjitte 10, 9051 AS Stiens.</li>
                    </ul>
                    <p className="mt-4">Para obtener políticas detalladas de envío y devoluciones, visite nuestra página de Envío y Devoluciones.</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Cambios en esta Política de privacidad</h2>
                    <p>
                        Podemos actualizar esta política ocasionalmente para reflejar los cambios en nuestras prácticas o requisitos legales. Le recomendamos que revise esta página con regularidad.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Contacto</h2>
                    <p className="mb-4">Si tiene preguntas o inquietudes sobre esta Política de privacidad, póngase en contacto con:</p>
                    <p><strong>De Vries Marine</strong></p>
                    <ul className="list-none space-y-1">
                        <li>Correo electrónico: info@marinepartsystem.com</li>
                        <li>Teléfono: +31 682439981</li>
                        <li>Dirección: Seeaster 10, 9051 VG Stiens, Países Bajos</li>
                    </ul>
                </div>

                <p className="font-bold">Al utilizar nuestro sitio web y servicios, usted acepta esta Política de privacidad.</p>
            </div>
        );
    }

    // Default to English
    return (
        <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
                <p className="mb-4">Effective Date: May 26, 2025</p>
                <p>
                    At De Vries Marine (trading as MarinePartSystem), we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit or make a purchase from marinepartsystem.com.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
                <p className="mb-4">We collect the following types of information:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Personal Identification Information:</strong> Name, email address, phone number, billing and shipping addresses.</li>
                    <li><strong>Payment Information:</strong> Data related to payment processing through Mollie Payments, including iDEAL, PayPal, credit cards, and others.</li>
                    <li><strong>Technical Information:</strong> IP addresses, browser type, referring pages, and time spent on the site.</li>
                    <li><strong>Cookies & Tracking Data:</strong> Information about your browsing behavior, including pages visited, frequency of visits, and interactions with our website.</li>
                    <li><strong>Marketing Data:</strong> Information you provide when signing up for newsletters, promotional emails, or abandoned cart reminders.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
                <p className="mb-4">Your data is used to:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Process and fulfill your orders.</li>
                    <li>Communicate with you about your orders and customer support.</li>
                    <li>Improve our website and personalize your shopping experience.</li>
                    <li>Send you marketing emails, including newsletters, promotions, and abandoned cart notifications.</li>
                    <li>Run analytics and advertising campaigns through Google Analytics and Google Ads.</li>
                    <li>Comply with legal obligations.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Sharing Your Information</h2>
                <p className="mb-4">We may share your information with trusted third parties, including:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Payment Processors:</strong> Mollie Payments to securely process your payments.</li>
                    <li><strong>Shipping Providers:</strong> DHL and PostNL to deliver your orders.</li>
                    <li><strong>Analytics and Advertising Providers:</strong> Google Analytics and Google Ads to analyze and improve our services and marketing.</li>
                    <li><strong>Marketing Service Providers:</strong> For email marketing and customer engagement.</li>
                </ul>
                <p className="mt-4">
                    All third parties are obligated to protect your information and only use it as necessary to provide their services.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking Technologies</h2>
                <p className="mb-4">We use cookies to:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Remember your preferences and login status.</li>
                    <li>Analyze site usage and performance via Google Analytics.</li>
                    <li>Deliver personalized advertising through Google Ads.</li>
                </ul>
                <p className="mt-4">
                    By using our website, you consent to our use of cookies. You can disable cookies through your browser settings; however, some features of the website may not function properly if cookies are disabled.
                </p>
                <p className="mt-4">
                    We also monitor where visitors first visit the website and from which page they leave. We keep this information anonymously and is not linked to other personal information.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Privacy Rights</h2>
                <p className="mb-4">Depending on your location, you may have rights under applicable data protection laws, including:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Accessing the personal data we hold about you.</li>
                    <li>Requesting corrections or deletion of your personal data.</li>
                    <li>Opting out of marketing communications.</li>
                    <li>Restricting or objecting to certain data processing activities.</li>
                </ul>
                <p className="mt-4">To exercise these rights, please contact us at:</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>info@marinepartsystem.com</li>
                    <li>+31 682439981</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Shipping and Returns</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Shipping Address:</strong> We ship worldwide using DHL and PostNL.</li>
                    <li><strong>Returns Address:</strong> Return goods to Ljipstrjitte 10, 9051 AS Stiens.</li>
                </ul>
                <p className="mt-4">For detailed shipping and return policies, please visit our Shipping & Returns page.</p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Privacy Policy</h2>
                <p>
                    We may update this policy occasionally to reflect changes in our practices or legal requirements. We encourage you to review this page regularly.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                <p className="mb-4">If you have questions or concerns about this Privacy Policy, please contact:</p>
                <p><strong>De Vries Marine</strong></p>
                <ul className="list-none space-y-1">
                    <li>Email: info@marinepartsystem.com</li>
                    <li>Phone: +31 682439981</li>
                    <li>Address: Seeaster 10, 9051 VG Stiens, The Netherlands</li>
                </ul>
            </div>

            <p className="font-bold">By using our website and services, you consent to this Privacy Policy.</p>
        </div>
    )
}

export default Content
