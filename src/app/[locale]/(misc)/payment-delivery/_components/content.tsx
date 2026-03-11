"use client"

import { useParams } from 'next/navigation';

const Content = () => {
    const params = useParams();
    const locale = (params?.locale as string) || 'en';

    if (locale === 'nl') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Betaling & Levering</h1>
                    <p>
                        Bij MarinePartSystem streven we naar een soepel en transparant bestelproces. Hier vindt u alle informatie over onze betaalmethoden, verzending en levering.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Betaalmethoden</h2>
                    <p className="mb-4">Wij werken samen met Mollie Payments om veilige en betrouwbare betalingen te garanderen. U kunt betalen met:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>iDEAL:</strong> Direct betalen via uw eigen bank (Nederland).</li>
                        <li><strong>PayPal:</strong> Veilig betalen met uw PayPal-rekening.</li>
                        <li><strong>Creditcards:</strong> Visa, Mastercard, American Express.</li>
                        <li><strong>Bancontact:</strong> Direct betalen via uw bank (België).</li>
                        <li><strong>Bankoverschrijving:</strong> Vooruitbetaling per bank.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Verzending & Verwerkingskosten</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Wij verzenden wereldwijd met betrouwbare partners zoals <strong>DHL</strong> en <strong>PostNL</strong>.</li>
                        <li>Bestellingen worden meestal binnen 24 uur verwerkt (op werkdagen).</li>
                        <li>Verzendkosten worden automatisch berekend tijdens het afrekenproces op basis van gewicht en bestemming.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Levertijden</h2>
                    <p className="mb-4">De geschatte levertijden zijn als volgt:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Nederland:</strong> 1-2 werkdagen.</li>
                        <li><strong>Europa:</strong> 3-7 werkdagen.</li>
                        <li><strong>Buiten Europa:</strong> 7-14 werkdagen (afhankelijk van inklaring).</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Uw Bestelling Volgen</h2>
                    <p>
                        Zodra uw bestelling is verzonden, ontvangt u een e-mail met een Track & Trace-code zodat u uw pakket tot aan uw deur kunt volgen.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Buitenlandse Zendingen & Douane</h2>
                    <p>
                        Voor zendingen buiten de Europese Unie kunnen douanerechten of invoerbelastingen van toepassing zijn. Deze kosten zijn voor rekening van de klant.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact over uw Bestelling</h2>
                    <p>
                        Heeft u vragen over de status van uw bestelling of betaling? Neem contact op met onze klantenservice via <a href="mailto:info@marinepartsystem.com" className="underline">info@marinepartsystem.com</a>.
                    </p>
                </div>
            </div>
        );
    }

    if (locale === 'de') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Zahlung & Lieferung</h1>
                    <p>
                        Bei MarinePartSystem streben wir einen reibungslosen und transparenten Bestellprozess an. Hier finden Sie alle Informationen zu unseren Zahlungsmethoden, Versand und Lieferung.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Zahlungsmethoden</h2>
                    <p className="mb-4">Wir arbeiten mit Mollie Payments zusammen, um sichere und zuverlässige Zahlungen zu gewährleisten. Sie können bezahlen mit:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>iDEAL:</strong> Direkte Zahlung über Ihre eigene Bank (Niederlande).</li>
                        <li><strong>PayPal:</strong> Sicher bezahlen mit Ihrem PayPal-Konto.</li>
                        <li><strong>Kreditkarten:</strong> Visa, Mastercard, American Express.</li>
                        <li><strong>Bancontact:</strong> Direkte Zahlung über Ihre Bank (Belgien).</li>
                        <li><strong>Banküberweisung:</strong> Vorauskasse per Bank.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Versand & Bearbeitungsgebühren</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Wir versenden weltweit mit zuverlässigen Partnern wie <strong>DHL</strong> und <strong>PostNL</strong>.</li>
                        <li>Bestellungen werden in der Regel innerhalb von 24 Stunden bearbeitet (an Werktagen).</li>
                        <li>Die Versandkosten werden während des Bestellvorgangs automatisch basierend auf Gewicht und Bestimmungsort berechnet.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Lieferzeiten</h2>
                    <p className="mb-4">Die geschätzten Lieferzeiten sind wie folgt:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Niederlande:</strong> 1-2 Werktage.</li>
                        <li><strong>Europa:</strong> 3-7 Werktage.</li>
                        <li><strong>Außerhalb Europas:</strong> 7-14 Werktage (abhängig von der Zollabwicklung).</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Verfolgung Ihrer Bestellung</h2>
                    <p>
                        Sobald Ihre Bestellung versandt wurde, erhalten Sie eine E-Mail mit einem Track & Trace-Code, damit Sie Ihr Paket bis zu Ihrer Haustür verfolgen können.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Auslandsversand & Zoll</h2>
                    <p>
                        Bei Sendungen außerhalb der Europäischen Union können Zollgebühren oder Einfuhrsteuern anfallen. Diese Kosten gehen zu Lasten des Kunden.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Kontakt zu Ihrer Bestellung</h2>
                    <p>
                        Haben Sie Fragen zum Status Ihrer Bestellung oder Zahlung? Kontaktieren Sie unseren Kundenservice unter <a href="mailto:info@marinepartsystem.com" className="underline">info@marinepartsystem.com</a>.
                    </p>
                </div>
            </div>
        );
    }

    if (locale === 'es') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Pago y Entrega</h1>
                    <p>
                        En MarinePartSystem nos esforzamos por ofrecer un proceso de pedido fluido y transparente. Aquí encontrará toda la información sobre nuestros métodos de pago, envío y entrega.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Métodos de Pago</h2>
                    <p className="mb-4">Colaboramos con Mollie Payments para garantizar pagos seguros y fiables. Puede pagar con:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>iDEAL:</strong> Pago directo a través de su propio banco (Países Bajos).</li>
                        <li><strong>PayPal:</strong> Pago seguro con su cuenta PayPal.</li>
                        <li><strong>Tarjetas de crédito:</strong> Visa, Mastercard, American Express.</li>
                        <li><strong>Bancontact:</strong> Pago directo a través de su banco (Bélgica).</li>
                        <li><strong>Transferencia bancaria:</strong> Pago por adelantado a través de banco.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Envío y Gastos de Gestión</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Enviamos a todo el mundo con socios de confianza como <strong>DHL</strong> y <strong>PostNL</strong>.</li>
                        <li>Los pedidos suelen procesarse en un plazo de 24 horas (en días laborables).</li>
                        <li>Los gastos de envío se calculan automáticamente durante el proceso de pago en función del peso y el destino.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Plazos de Entrega</h2>
                    <p className="mb-4">Los plazos de entrega estimados son los siguientes:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Países Bajos:</strong> 1-2 días laborables.</li>
                        <li><strong>Europa:</strong> 3-7 días laborables.</li>
                        <li><strong>Fuera de Europa:</strong> 7-14 días laborables (dependiendo del despacho de aduanas).</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Seguimiento de su Pedido</h2>
                    <p>
                        Una vez enviado su pedido, recibirá un correo electrónico con un código de seguimiento (Track & Trace) para que pueda seguir su paquete hasta su puerta.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Envíos Internacionales y Aduanas</h2>
                    <p>
                        Para los envíos fuera de la Unión Europea, pueden aplicarse aranceles aduaneros o impuestos de importación. Estos costes corren a cargo del cliente.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Contacto sobre su Pedido</h2>
                    <p>
                        ¿Tiene alguna pregunta sobre el estado de su pedido o pago? Póngase en contacto con nuestro servicio de atención al cliente en <a href="mailto:info@marinepartsystem.com" className="underline">info@marinepartsystem.com</a>.
                    </p>
                </div>
            </div>
        );
    }

    // Default to English
    return (
        <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment & Delivery</h1>
                <p>
                    At MarinePartSystem, we strive for a smooth and transparent ordering process. Here you will find all the information regarding our payment methods, shipping, and delivery.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Payment Methods</h2>
                <p className="mb-4">We partner with Mollie Payments to ensure secure and reliable payments. You can pay using:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>iDEAL:</strong> Direct payment via your own bank (Netherlands).</li>
                    <li><strong>PayPal:</strong> Secure payment with your PayPal account.</li>
                    <li><strong>Credit Cards:</strong> Visa, Mastercard, American Express.</li>
                    <li><strong>Bancontact:</strong> Direct payment via your bank (Belgium).</li>
                    <li><strong>Bank Transfer:</strong> Pre-payment by bank.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Shipping & Handling</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>We ship worldwide with reliable partners like <strong>DHL</strong> and <strong>PostNL</strong>.</li>
                    <li>Orders are typically processed within 24 hours (on business days).</li>
                    <li>Shipping costs are calculated automatically during checkout based on weight and destination.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Delivery Times</h2>
                <p className="mb-4">Estimated delivery times are as follows:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Netherlands:</strong> 1-2 business days.</li>
                    <li><strong>Europe:</strong> 3-7 business days.</li>
                    <li><strong>Outside Europe:</strong> 7-14 business days (depending on customs clearance).</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Tracking Your Order</h2>
                <p>
                    Once your order is shipped, you will receive an email with a Track & Trace code so you can follow your package right to your door.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">International Shipping & Customs</h2>
                <p>
                    For shipments outside the European Union, customs duties or import taxes may apply. These costs are the responsibility of the customer.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact About Your Order</h2>
                <p>
                    Do you have questions about the status of your order or payment? Contact our customer service team at <a href="mailto:info@marinepartsystem.com" className="underline">info@marinepartsystem.com</a>.
                </p>
            </div>
        </div>
    )
}

export default Content
