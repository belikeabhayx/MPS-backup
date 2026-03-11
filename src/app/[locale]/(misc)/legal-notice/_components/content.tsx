"use client"

import { useParams } from 'next/navigation';

const Content = () => {
    const params = useParams();
    const locale = (params?.locale as string) || 'en';

    if (locale === 'nl') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Juridische Kennisgeving (Impressum)</h1>
                    <p className="mb-4">Informatie volgens § 5 TMG / Nederlandse wetgeving:</p>
                    <p><strong>De Vries Marine</strong></p>
                    <p>Handelend onder de naam: <strong>MarinePartSystem</strong></p>
                    <p>Seeaster 10</p>
                    <p>9051 VG Stiens</p>
                    <p>Nederland</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact</h2>
                    <p>Telefoon: +31 6 8243 9981</p>
                    <p>E-mail: info@marinepartsystem.com</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Inschrijving</h2>
                    <p>Kamer van Koophandel (KvK) nummer: 83128069</p>
                    <p>BTW-identificatienummer: NL003779297B32</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">EU-geschillenbeslechting</h2>
                    <p>
                        De Europese Commissie biedt een platform voor online geschillenbeslechting (ODR): <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="underline">https://ec.europa.eu/consumers/odr</a>.
                        Onze e-mail vindt u hierboven in de juridische kennisgeving.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimer</h2>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Aansprakelijkheid voor inhoud</h3>
                    <p>
                        Als dienstverlener zijn wij verantwoordelijk voor onze eigen inhoud op deze pagina's volgens de algemene wetgeving. We zijn echter niet verplicht om verzonden of opgeslagen informatie van derden te controleren of omstandigheden te onderzoeken die wijzen op illegale activiteiten.
                    </p>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Aansprakelijkheid voor links</h3>
                    <p>
                        Ons aanbod bevat links naar externe websites van derden over de inhoud waarvan wij geen invloed hebben. Daarom kunnen wij voor deze externe inhoud ook geen aansprakelijkheid aanvaarden. Voor de inhoud van de gelinkte pagina's is altijd de betreffende aanbieder of exploitant van de pagina's verantwoordelijk.
                    </p>
                </div>
            </div>
        );
    }

    if (locale === 'de') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Impressum</h1>
                    <p className="mb-4">Angaben gemäß § 5 TMG:</p>
                    <p><strong>De Vries Marine</strong></p>
                    <p>Handelnd unter dem Namen: <strong>MarinePartSystem</strong></p>
                    <p>Seeaster 10</p>
                    <p>9051 VG Stiens</p>
                    <p>Niederlande</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Kontakt</h2>
                    <p>Telefon: +31 6 8243 9981</p>
                    <p>E-Mail: info@marinepartsystem.com</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Registereintrag</h2>
                    <p>Handelsregisternummer (KvK): 83128069</p>
                    <p>Umsatzsteuer-Identifikationsnummer: NL003779297B32</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">EU-Streitschlichtung</h2>
                    <p>
                        Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="underline">https://ec.europa.eu/consumers/odr</a>.
                        Unsere E-Mail-Adresse finden Sie oben im Impressum.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Haftungsausschluss</h2>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Haftung für Inhalte</h3>
                    <p>
                        Als Diensteanbieter sind wir gemäß den allgemeinen Gesetzen für eigene Inhalte auf diesen Seiten verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                    </p>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Haftung für Links</h3>
                    <p>
                        Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                    </p>
                </div>
            </div>
        );
    }

    if (locale === 'es') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Aviso Legal</h1>
                    <p className="mb-4">Información según la legislación aplicable:</p>
                    <p><strong>De Vries Marine</strong></p>
                    <p>Operando bajo el nombre: <strong>MarinePartSystem</strong></p>
                    <p>Seeaster 10</p>
                    <p>9051 VG Stiens</p>
                    <p>Países Bajos</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Contacto</h2>
                    <p>Teléfono: +31 6 8243 9981</p>
                    <p>Correo electrónico: info@marinepartsystem.com</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Registro</h2>
                    <p>Número de Cámara de Comercio (KvK): 83128069</p>
                    <p>Número de identificación fiscal (IVA): NL003779297B32</p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Resolución de litigios de la UE</h2>
                    <p>
                        La Comisión Europea facilita una plataforma de resolución de litigios en línea: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="underline">https://ec.europa.eu/consumers/odr</a>.
                        Encontrará nuestro correo electrónico en la parte superior del aviso legal.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Exención de responsabilidad</h2>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Responsabilidad por el contenido</h3>
                    <p>
                        Como prestadores de servicios, somos responsables de nuestros propios contenidos en estas páginas de acuerdo con las leyes generales. Sin embargo, no estamos obligados a supervisar la información de terceros transmitida o almacenada ni a investigar circunstancias que indiquen una actividad ilegal.
                    </p>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Responsabilidad por los enlaces</h3>
                    <p>
                        Nuestra oferta contiene enlaces a sitios web externos de terceros, sobre cuyos contenidos no tenemos ninguna influencia. Por lo tanto, no podemos aceptar ninguna responsabilidad por estos contenidos ajenos. El proveedor o el operador de las páginas correspondientes es siempre responsable del contenido de las páginas enlazadas.
                    </p>
                </div>
            </div>
        );
    }

    // Default to English
    return (
        <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Legal Notice</h1>
                <p className="mb-4">Information according to § 5 TMG / Dutch law:</p>
                <p><strong>De Vries Marine</strong></p>
                <p>Trading as: <strong>MarinePartSystem</strong></p>
                <p>Seeaster 10</p>
                <p>9051 VG Stiens</p>
                <p>The Netherlands</p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact</h2>
                <p>Phone: +31 6 8243 9981</p>
                <p>Email: info@marinepartsystem.com</p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Registration</h2>
                <p>Chamber of Commerce (KvK) number: 83128069</p>
                <p>VAT Identification Number: NL003779297B32</p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">EU Dispute Resolution</h2>
                <p>
                    The European Commission provides a platform for online dispute resolution (ODR): <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="underline">https://ec.europa.eu/consumers/odr</a>.
                    Our e-mail can be found above in the legal notice.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimer</h2>
                <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Liability for Content</h3>
                <p>
                    As a service provider, we are responsible for our own content on these pages in accordance with general laws. However, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.
                </p>
                <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Liability for Links</h3>
                <p>
                    Our offer contains links to external third-party websites over whose content we have no influence. Therefore, we cannot accept any responsibility for this external content. The respective provider or operator of the pages is always responsible for the content of the linked pages.
                </p>
            </div>
        </div>
    )
}

export default Content
