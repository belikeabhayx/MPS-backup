"use client"

import { useParams } from 'next/navigation';

const Content = () => {
    const params = useParams();
    const locale = (params?.locale as string) || 'en';

    if (locale === 'nl') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Herroepingsrecht</h1>
                    <p className="mb-4">
                        U heeft het recht om uw bestelling tot 14 dagen na ontvangst zonder opgave van reden te annuleren. Na annulering heeft u nogmaals 14 dagen om uw product retour te sturen.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Uitoefening van het Herroepingsrecht</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Om gebruik te maken van dit recht, kunt u contact met ons opnemen via <a href="mailto:info@marinepartsystem.com" className="underline">info@marinepartsystem.com</a> of het retourformulier invullen.</li>
                        <li>Wij zullen vervolgens het verschuldigde orderbedrag binnen 14 dagen na aanmelding van uw retour terugstorten, mits het product reeds in goede orde retour ontvangen is.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Retourkosten</h2>
                    <p>
                        De kosten voor het retourneren van de producten van u naar de webwinkel zijn voor uw eigen rekening. Voor de exacte tarieven kunt u de website van uw vervoerder raadplegen.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Verplichtingen tijdens de Bedenktijd</h2>
                    <p>
                        Tijdens de bedenktijd dient u zorgvuldig om te gaan met het product en de verpakking. U mag het product slechts uitpakken of gebruiken voor zover dat nodig is om de aard, de kenmerken en de werking van het product vast te stellen (zoals u in een fysieke winkel zou doen).
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Uitsluiting van het Herroepingsrecht</h2>
                    <p className="mb-4">Sommige producten zijn uitgesloten van het herroepingsrecht, zoals:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Producten die door de ondernemer tot stand zijn gebracht overeenkomstig specificaties van de consument (maatwerk).</li>
                        <li>Verzegelde producten die om redenen van gezondheidsbescherming of hygiëne niet geschikt zijn om te worden teruggezonden en waarvan de verzegeling na levering is verbroken.</li>
                        <li>Elektronische onderdelen waarvan de verpakking is geopend.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Retouradres</h2>
                    <p><strong>MarinePartSystem</strong></p>
                    <p>Ljipstrjitte 10, 9051 AS Stiens, Nederland</p>
                </div>
            </div>
        );
    }

    if (locale === 'de') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Widerrufsrecht</h1>
                    <p className="mb-4">
                        Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter die Waren in Besitz genommen haben bzw. hat.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Ausübung des Widerrufsrechts</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder E-Mail an <a href="mailto:info@marinepartsystem.com" className="underline">info@marinepartsystem.com</a>) über Ihren Entschluss informieren.</li>
                        <li>Wir werden Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzahlen, an dem die Mitteilung über Ihren Widerruf bei uns eingegangen ist.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Rücksendekosten</h2>
                    <p>
                        Sie tragen die unmittelbaren Kosten der Rücksendung der Waren. Die genauen Tarife entnehmen Sie bitte der Website Ihres Versanddienstleisters.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Pflichten während der Widerrufsfrist</h2>
                    <p>
                        Während der Widerrufsfrist müssen Sie das Produkt und die Verpackung sorgfältig behandeln. Sie dürfen das Produkt nur in dem Maße auspacken oder verwenden, wie es zur Feststellung der Beschaffenheit, Eigenschaften und Funktionsweise des Produkts erforderlich ist (wie Sie es in einem Ladengeschäft tun würden).
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Ausschluss des Widerrufsrechts</h2>
                    <p className="mb-4">Das Widerrufsrecht besteht nicht bei den folgenden Verträgen:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Verträge zur Lieferung von Waren, die nicht vorgefertigt sind und für deren Herstellung eine individuelle Auswahl oder Bestimmung durch den Verbraucher maßgeblich ist (Maßarbeit).</li>
                        <li>Verträge zur Lieferung versiegelter Waren, die aus Gründen des Gesundheitsschutzes oder der Hygiene nicht zur Rückgabe geeignet sind, wenn ihre Versiegelung nach der Lieferung entfernt wurde.</li>
                        <li>Elektronische Teile, deren Verpackung geöffnet wurde.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Rücksendeadresse</h2>
                    <p><strong>MarinePartSystem</strong></p>
                    <p>Ljipstrjitte 10, 9051 AS Stiens, Niederlande</p>
                </div>
            </div>
        );
    }

    if (locale === 'es') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Derecho de Desistimiento</h1>
                    <p className="mb-4">
                        Tiene usted derecho a desistir del presente contrato en un plazo de 14 días naturales sin necesidad de justificación. El plazo de desistimiento expirará a los 14 días naturales del día que usted o un tercero por usted indicado, distinto del transportista, adquirió la posesión material de los bienes.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Ejercicio del Derecho de Desistimiento</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Para ejercer el derecho de desistimiento, deberá notificarnos su decisión de desistir del contrato a través de una declaración inequívoca (por ejemplo, una carta enviada por correo postal o correo electrónico a <a href="mailto:info@marinepartsystem.com" className="underline">info@marinepartsystem.com</a>).</li>
                        <li>Le devolveremos todos los pagos recibidos de usted, incluidos los gastos de entrega, sin ninguna demora indebida y, en todo caso, a más tardar 14 días naturales a partir de la fecha en la que se nos informe de su decisión de desistir del presente contrato.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Costes de Devolución</h2>
                    <p>
                        Deberá usted asumir el coste directo de devolución de los bienes. Para conocer las tarifas exactas, consulte el sitio web de su transportista.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Obligaciones durante el Periodo de Reflexión</h2>
                    <p>
                        Durante el periodo de reflexión, debe tratar el producto y el embalaje con cuidado. Solo podrá desembalar o utilizar el producto en la medida necesaria para establecer la naturaleza, las características y el funcionamiento del producto (como lo haría en una tienda física).
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Exclusión del Derecho de Desistimiento</h2>
                    <p className="mb-4">El derecho de desistimiento no será aplicable a los contratos que se refieran a:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>El suministro de bienes confeccionados conforme a las especificaciones del consumidor o claramente personalizados (a medida).</li>
                        <li>El suministro de bienes precintados que no sean aptos para ser devueltos por razones de protección de la salud o higiene y que hayan sido desprecintados tras la entrega.</li>
                        <li>Componentes electrónicos cuyo embalaje haya sido abierto.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Dirección de Devolución</h2>
                    <p><strong>MarinePartSystem</strong></p>
                    <p>Ljipstrjitte 10, 9051 AS Stiens, Países Bajos</p>
                </div>
            </div>
        );
    }

    // Default to English
    return (
        <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Right of Withdrawal</h1>
                <p className="mb-4">
                    You have the right to cancel your order up to 14 days after receipt without giving any reason. After cancellation, you have another 14 days to return your product.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Exercising the Right of Withdrawal</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>To exercise this right, you can contact us at <a href="mailto:info@marinepartsystem.com" className="underline">info@marinepartsystem.com</a> or use our return form.</li>
                    <li>We will then refund the order amount due within 14 days after registration of your return, provided the product has already been received back in good order.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Return Shipping Costs</h2>
                <p>
                    The shipping costs for returning the products from you to the webshop are at your own expense. For the exact rates, please consult your carrier&apos;s website.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Obligations During the Cooling-off Period</h2>
                <p>
                    During the cooling-off period, you must handle the product and its packaging with care. You may only unpack or use the product to the extent necessary to determine the nature, characteristics, and functioning of the product (as you would in a physical store).
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Exclusion from the Right of Withdrawal</h2>
                <p className="mb-4">Some products are excluded from the right of withdrawal, such as:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Products created according to consumer specifications (custom-made).</li>
                    <li>Sealed products that are not suitable for return for reasons of health protection or hygiene and whose seal has been broken after delivery.</li>
                    <li>Electronic parts whose packaging has been opened.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Return Address</h2>
                <p><strong>MarinePartSystem</strong></p>
                <p>Ljipstrjitte 10, 9051 AS Stiens, The Netherlands</p>
            </div>
        </div>
    )
}

export default Content
