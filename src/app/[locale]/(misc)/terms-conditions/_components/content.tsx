"use client"

import { useParams } from 'next/navigation';

const Content = () => {
    const params = useParams();
    const locale = (params?.locale as string) || 'en';

    if (locale === 'nl') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Algemene Voorwaarden</h1>
                    <p className="mb-4">Laatst bijgewerkt: 26 mei 2025</p>
                    <p>
                        Welkom bij MarinePartSystem. Deze Algemene Voorwaarden zijn van toepassing op alle aanbiedingen, overeenkomsten en leveringen van De Vries Marine (handelend onder de naam MarinePartSystem). Door onze website te gebruiken en bij ons te bestellen, gaat u akkoord met deze voorwaarden.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Toepasbaarheid</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Deze voorwaarden zijn van toepassing op elke overeenkomst tussen MarinePartSystem en de klant.</li>
                        <li>Eventuele afwijkingen van deze voorwaarden zijn alleen geldig indien deze schriftelijk zijn overeengekomen.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Aanbiedingen en Overeenkomsten</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Alle aanbiedingen zijn vrijblijvend, tenzij uitdrukkelijk anders vermeld.</li>
                        <li>Een overeenkomst komt tot stand op het moment dat een orderbevestiging naar de klant wordt gestuurd of wanneer de uitvoering van de bestelling begint.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Prijzen</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Prijzen zijn inclusief BTW, tenzij anders vermeld voor zakelijke klanten.</li>
                        <li>Prijzen zijn exclusief verzendkosten, die tijdens het afrekenproces worden berekend.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Betaling</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Betalingen worden verwerkt via Mollie Payments.</li>
                        <li>Wij accepteren verschillende betaalmethoden, waaronder iDEAL, PayPal en creditcards.</li>
                        <li>De bestelling wordt pas verzonden nadat de volledige betaling is ontvangen.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Levering</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Wij streven ernaar om bestellingen zo snel mogelijk te leveren. Genoemde levertijden zijn indicatief.</li>
                        <li>MarinePartSystem is niet aansprakelijk voor vertragingen veroorzaakt door de vervoerder (DHL, PostNL).</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Eigendomsvoorbehoud</h2>
                    <p>
                        Geleverde producten blijven eigendom van MarinePartSystem totdat de klant alle verplichtingen uit de overeenkomst volledig is nagekomen.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Klachten en Garantie</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>De klant dient de producten bij ontvangst te inspecteren.</li>
                        <li>Klachten over gebreken moeten binnen 14 dagen na ontdekking schriftelijk worden gemeld.</li>
                        <li>Garantie wordt verleend volgens de wettelijke bepalingen en de garantievoorwaarden van de fabrikant.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Aansprakelijkheid</h2>
                    <p>
                        De aansprakelijkheid van MarinePartSystem is beperkt tot het bedrag van de factuur van de betreffende bestelling. Wij zijn niet aansprakelijk voor indirecte schade.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Intellectueel Eigendom</h2>
                    <p>
                        Alle teksten, afbeeldingen en ontwerpen op onze website zijn eigendom van MarinePartSystem of onze licentiegevers en mogen niet zonder toestemming worden gebruikt.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Toepasselijk Recht</h2>
                    <p>
                        Op alle overeenkomsten is uitsluitend het Nederlands recht van toepassing. Geschillen zullen worden voorgelegd aan de bevoegde rechter in Nederland.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Contactgegevens</h2>
                    <p><strong>De Vries Marine</strong></p>
                    <ul className="list-none space-y-1">
                        <li>E-mail: info@marinepartsystem.com</li>
                        <li>Telefoon: +31 682439981</li>
                        <li>Adres: Seeaster 10, 9051 VG Stiens, Nederland</li>
                    </ul>
                </div>
            </div>
        );
    }

    if (locale === 'de') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Allgemeine Geschäftsbedingungen</h1>
                    <p className="mb-4">Zuletzt aktualisiert: 26. Mai 2025</p>
                    <p>
                        Willkommen bei MarinePartSystem. Diese Allgemeinen Geschäftsbedingungen gelten für alle Angebote, Verträge und Lieferungen von De Vries Marine (handelnd als MarinePartSystem). Durch die Nutzung unserer Website und die Bestellung bei uns erklären Sie sich mit diesen Bedingungen einverstanden.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Geltungsbereich</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Diese Bedingungen gelten für jeden Vertrag zwischen MarinePartSystem und dem Kunden.</li>
                        <li>Abweichungen von diesen Bedingungen sind nur wirksam, wenn sie schriftlich vereinbart wurden.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Angebote und Verträge</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Alle Angebote sind freibleibend, sofern nicht ausdrücklich anders angegeben.</li>
                        <li>Ein Vertrag kommt zustande, wenn eine Auftragsbestätigung an den Kunden gesendet wird oder mit Beginn der Ausführung der Bestellung.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Preise</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Die Preise verstehen sich inklusive Mehrwertsteuer, sofern nicht anders für Geschäftskunden angegeben.</li>
                        <li>Die Preise verstehen sich exklusive Versandkosten, die während des Bestellvorgangs berechnet werden.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Zahlung</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Zahlungen werden über Mollie Payments abgewickelt.</li>
                        <li>Wir akzeptieren verschiedene Zahlungsmethoden, darunter iDEAL, PayPal und Kreditkarten.</li>
                        <li>Die Bestellung wird erst nach Erhalt der vollständigen Zahlung versandt.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Lieferung</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Wir bemühen uns, Bestellungen so schnell wie möglich zu liefern. Genannte Lieferzeiten sind unverbindlich.</li>
                        <li>MarinePartSystem haftet nicht für Verzögerungen durch den Frachtführer (DHL, PostNL).</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Eigentumsvorbehalt</h2>
                    <p>
                        Die gelieferten Produkte bleiben Eigentum von MarinePartSystem, bis der Kunde alle Verpflichtungen aus dem Vertrag vollständig erfüllt hat.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Reklamationen und Garantie</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Der Kunde hat die Produkte bei Erhalt zu prüfen.</li>
                        <li>Reklamationen über Mängel müssen innerhalb von 14 Tagen nach Entdeckung schriftlich gemeldet werden.</li>
                        <li>Die Garantie erfolgt nach den gesetzlichen Bestimmungen und den Garantiebedingungen des Herstellers.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Haftung</h2>
                    <p>
                        Die Haftung von MarinePartSystem ist auf den Rechnungsbetrag der jeweiligen Bestellung begrenzt. Wir haften nicht für indirekte Schäden.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Geistiges Eigentum</h2>
                    <p>
                        Alle Texte, Bilder und Designs auf unserer Website sind Eigentum von MarinePartSystem oder unseren Lizenzgebern und dürfen nicht ohne Erlaubnis verwendet werden.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Anwendbares Recht</h2>
                    <p>
                        Für alle Verträge gilt ausschließlich niederländisches Recht. Streitigkeiten werden dem zuständigen Gericht in den Niederlanden vorgelegt.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Kontaktdaten</h2>
                    <p><strong>De Vries Marine</strong></p>
                    <ul className="list-none space-y-1">
                        <li>E-Mail: info@marinepartsystem.com</li>
                        <li>Telefon: +31 682439981</li>
                        <li>Anschrift: Seeaster 10, 9051 VG Stiens, Niederlande</li>
                    </ul>
                </div>
            </div>
        );
    }

    if (locale === 'es') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Términos y Condiciones</h1>
                    <p className="mb-4">Última actualización: 26 de mayo de 2025</p>
                    <p>
                        Bienvenido a MarinePartSystem. Estos Términos y Condiciones se aplican a todas las ofertas, acuerdos y entregas de De Vries Marine (que opera como MarinePartSystem). Al utilizar nuestro sitio web y realizar un pedido, usted acepta estos términos.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Aplicabilidad</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Estos términos se aplican a todos los acuerdos entre MarinePartSystem y el cliente.</li>
                        <li>Cualquier desviación de estos términos solo es válida si se acuerda por escrito.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Ofertas y Acuerdos</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Todas las ofertas son sin compromiso, a menos que se indique explícitamente lo contrario.</li>
                        <li>Un acuerdo se finaliza cuando se envía una confirmación de pedido al cliente o cuando comienza la ejecución del pedido.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Precios</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Los precios incluyen el IVA, a menos que se indique lo contrario para clientes comerciales.</li>
                        <li>Los precios no incluyen los gastos de envío, que se calculan durante el proceso de pago.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Pago</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Los pagos se procesan a través de Mollie Payments.</li>
                        <li>Aceptamos varios métodos de pago, incluyendo iDEAL, PayPal y tarjetas de crédito.</li>
                        <li>El pedido solo se enviará tras recibir el pago completo.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Entrega</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Nos esforzamos por entregar los pedidos lo antes posible. Los plazos de entrega mencionados son orientativos.</li>
                        <li>MarinePartSystem no se hace responsable de los retrasos causados por el transportista (DHL, PostNL).</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Reserva de Propiedad</h2>
                    <p>
                        Los productos entregados siguen siendo propiedad de MarinePartSystem hasta que el cliente haya cumplido íntegramente todas las obligaciones del acuerdo.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Reclamaciones y Garantía</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>El cliente debe inspeccionar los productos al recibirlos.</li>
                        <li>Las reclamaciones por defectos deben notificarse por escrito en un plazo de 14 días tras su descubrimiento.</li>
                        <li>La garantía se concede de acuerdo con las disposiciones legales y las condiciones de garantía del fabricante.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Responsabilidad</h2>
                    <p>
                        La responsabilidad de MarinePartSystem se limita al importe de la factura del pedido correspondiente. No nos hacemos responsables de los daños indirectos.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Propiedad Intelectual</h2>
                    <p>
                        Todos los textos, imágenes y diseños de nuestro sitio web son propiedad de MarinePartSystem o de nuestros licenciantes y no pueden utilizarse sin permiso.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Ley Aplicable</h2>
                    <p>
                        Todos los acuerdos se rigen exclusivamente por la legislación neerlandesa. Las disputas se presentarán ante el tribunal competente de los Países Bajos.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Información de contacto</h2>
                    <p><strong>De Vries Marine</strong></p>
                    <ul className="list-none space-y-1">
                        <li>Correo electrónico: info@marinepartsystem.com</li>
                        <li>Teléfono: +31 682439981</li>
                        <li>Dirección: Seeaster 10, 9051 VG Stiens, Países Bajos</li>
                    </ul>
                </div>
            </div>
        );
    }

    // Default to English
    return (
        <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Terms & Conditions</h1>
                <p className="mb-4">Last Updated: May 26, 2025</p>
                <p>
                    Welcome to MarinePartSystem. These Terms & Conditions apply to all offers, agreements, and deliveries from De Vries Marine (trading as MarinePartSystem). By using our website and ordering from us, you agree to these terms.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Applicability</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>These terms apply to every agreement between MarinePartSystem and the customer.</li>
                    <li>Any deviations from these terms are only valid if agreed upon in writing.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Offers and Agreements</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>All offers are non-binding unless explicitly stated otherwise.</li>
                    <li>An agreement is finalized when an order confirmation is sent to the customer or when execution of the order begins.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Prices</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Prices include VAT unless otherwise stated for business customers.</li>
                    <li>Prices exclude shipping costs, which are calculated during the checkout process.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Payment</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Payments are processed through Mollie Payments.</li>
                    <li>We accept various payment methods, including iDEAL, PayPal, and credit cards.</li>
                    <li>The order will only be shipped after full payment is received.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Delivery</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>We strive to deliver orders as quickly as possible. Mentioned delivery times are indicative.</li>
                    <li>MarinePartSystem is not liable for delays caused by the carrier (DHL, PostNL).</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Retention of Title</h2>
                <p>
                    Delivered products remains the property of MarinePartSystem until the customer has fully met all obligations from the agreement.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Complaints and Warranty</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>The customer must inspect products upon receipt.</li>
                    <li>Complaints about defects must be reported in writing within 14 days of discovery.</li>
                    <li>Warranty is provided according to legal provisions and the manufacturer&apos;s warranty terms.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Liability</h2>
                <p>
                    The liability of MarinePartSystem is limited to the amount of the invoice for the relevant order. We are not liable for indirect damages.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Intellectual Property</h2>
                <p>
                    All texts, images, and designs on our website are the property of MarinePartSystem or our licensors and may not be used without permission.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Applicable Law</h2>
                <p>
                    All agreements are governed exclusively by Dutch law. Disputes shall be submitted to the competent court in The Netherlands.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                <p><strong>De Vries Marine</strong></p>
                <ul className="list-none space-y-1">
                    <li>Email: info@marinepartsystem.com</li>
                    <li>Phone: +31 682439981</li>
                    <li>Address: Seeaster 10, 9051 VG Stiens, The Netherlands</li>
                </ul>
            </div>
        </div>
    )
}

export default Content
