"use client"

import { useParams } from 'next/navigation';

const Content = () => {
    const params = useParams();
    const locale = (params?.locale as string) || 'en';

    if (locale === 'nl') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Cookiebeleid</h1>
                    <p className="mb-4">Laatst bijgewerkt: 26 mei 2025</p>
                    <p>
                        MarinePartSystem maakt op deze website gebruik van cookies. Een cookie is een eenvoudig klein bestandje dat met pagina’s van deze website wordt meegestuurd en door uw browser op uw harde schijf van uw computer wordt opgeslagen.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Waarom gebruiken we cookies?</h2>
                    <p className="mb-4">Wij gebruiken cookies om verschillende redenen:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Functionele cookies:</strong> Om de website goed te laten werken (bijv. uw winkelwagentje onthouden).</li>
                        <li><strong>Analytische cookies:</strong> Om het gebruik van de website te analyseren en te verbeteren via Google Analytics.</li>
                        <li><strong>Marketing cookies:</strong> Om u relevante advertenties te tonen via Google Ads op basis van uw browsegedrag.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Google Analytics</h2>
                    <p>
                        Via onze website wordt een cookie geplaatst van het Amerikaanse bedrijf Google, als deel van de "Analytics"-dienst. Wij gebruiken deze dienst om bij te houden en rapportages te krijgen over hoe bezoekers de website gebruiken. Google kan deze informatie aan derden verschaffen indien Google hiertoe wettelijk wordt verplicht, of voor zover derden de informatie namens Google verwerken. Wij hebben hier geen invloed op.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Google Ads & Remarketing</h2>
                    <p>
                        Wij maken gebruik van remarketing-cookies om u advertenties te tonen op websites van derden (inclusief Google) nadat u onze site heeft bezocht. Dit helpt ons om onze producten onder de aandacht te brengen bij bezoekers die eerder interesse hebben getoond.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies In- of Uitschakelen</h2>
                    <p>
                        U kunt het gebruik van cookies blokkeren door de instellingen in uw webbrowser aan te passen. Meer informatie over het in- en uitschakelen en het verwijderen van cookies kunt u vinden in de instructies en/of met behulp van de Help-functie van uw browser.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Wijzigingen</h2>
                    <p>
                        Wij behouden ons het recht voor om dit cookiebeleid aan te passen. Wijzigingen zullen op deze website worden gepubliceerd.
                    </p>
                </div>
            </div>
        );
    }

    if (locale === 'de') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Cookie-Richtlinie</h1>
                    <p className="mb-4">Zuletzt aktualisiert: 26. Mai 2025</p>
                    <p>
                        MarinePartSystem verwendet auf dieser Website Cookies. Ein Cookie ist eine einfache kleine Datei, die zusammen mit den Seiten dieser Website gesendet und von Ihrem Browser auf der Festplatte Ihres Computers gespeichert wird.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Warum verwenden wir Cookies?</h2>
                    <p className="mb-4">Wir verwenden Cookies aus verschiedenen Gründen:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Funktionale Cookies:</strong> Damit die Website ordnungsgemäß funktioniert (z. B. Merken Ihres Warenkorbs).</li>
                        <li><strong>Analytische Cookies:</strong> Um die Nutzung der Website über Google Analytics zu analysieren und zu verbessern.</li>
                        <li><strong>Marketing-Cookies:</strong> Um Ihnen über Google Ads relevante Werbung basierend auf Ihrem Surfverhalten anzuzeigen.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Google Analytics</h2>
                    <p>
                        Über unsere Website wird ein Cookie des US-Unternehmens Google im Rahmen des Dienstes "Analytics" gesetzt. Wir nutzen diesen Dienst, um nachzuverfolgen und Berichte darüber zu erhalten, wie Besucher die Website nutzen. Google kann diese Informationen an Dritte weitergeben, sofern Google gesetzlich dazu verpflichtet ist oder soweit Dritte die Informationen im Auftrag von Google verarbeiten. Wir haben darauf keinen Einfluss.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Google Ads & Remarketing</h2>
                    <p>
                        Wir verwenden Remarketing-Cookies, um Ihnen Werbung auf Websites Dritter (einschließlich Google) anzuzeigen, nachdem Sie unsere Website besucht haben. Dies hilft uns, unsere Produkte Besuchern vorzustellen, die zuvor Interesse gezeigt haben.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies aktivieren oder deaktivieren</h2>
                    <p>
                        Sie können die Verwendung von Cookies blockieren, indem Sie die Einstellungen in Ihrem Webbrowser anpassen. Weitere Informationen zum Aktivieren, Deaktivieren und Löschen von Cookies finden Sie in den Anweisungen und/oder über die Hilfe-Funktion Ihres Browsers.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Änderungen</h2>
                    <p>
                        Wir behalten uns das Recht vor, diese Cookie-Richtlinie anzupassen. Änderungen werden auf dieser Website veröffentlicht.
                    </p>
                </div>
            </div>
        );
    }

    if (locale === 'es') {
        return (
            <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Política de Cookies</h1>
                    <p className="mb-4">Última actualización: 26 de mayo de 2025</p>
                    <p>
                        MarinePartSystem utiliza cookies en este sitio web. Una cookie es un pequeño archivo sencillo que se envía junto con las páginas de este sitio web y que su navegador almacena en el disco duro de su ordenador.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Por qué utilizamos cookies?</h2>
                    <p className="mb-4">Utilizamos cookies por varios motivos:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Cookies funcionales:</strong> Para que el sitio web funcione correctamente (por ejemplo, recordar su carrito de la compra).</li>
                        <li><strong>Cookies analíticas:</strong> Para analizar y mejorar el uso del sitio web a través de Google Analytics.</li>
                        <li><strong>Cookies de marketing:</strong> Para mostrarle anuncios relevantes a través de Google Ads basados en su comportamiento de navegación.</li>
                    </ul>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Google Analytics</h2>
                    <p>
                        A través de nuestro sitio web se instala una cookie de la empresa estadounidense Google, como parte del servicio "Analytics". Utilizamos este servicio para realizar un seguimiento y obtener informes sobre cómo los visitantes utilizan el sitio web. Google puede transmitir esta información a terceros si así se lo requiere la ley, o si terceros procesan la información en nombre de Google. No tenemos ninguna influencia al respecto.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Google Ads y Remarketing</h2>
                    <p>
                        Utilizamos cookies de remarketing para mostrarle anuncios en sitios web de terceros (incluido Google) después de que haya visitado nuestro sitio. Esto nos ayuda a dar a conocer nuestros productos a los visitantes que han mostrado interés previamente.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Activar o desactivar las cookies</h2>
                    <p>
                        Puede bloquear el uso de cookies ajustando la configuración de su navegador web. Puede encontrar más información sobre cómo activar, desactivar y eliminar las cookies en las instrucciones y/o utilizando la función de Ayuda de su navegador.
                    </p>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Cambios</h2>
                    <p>
                        Nos reservamos el derecho a modificar esta política de cookies. Cualquier cambio se publicará en este sitio web.
                    </p>
                </div>
            </div>
        );
    }

    // Default to English
    return (
        <div className="col-span-1 lg:col-span-9 bg-white rounded-lg md:px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Cookie Policy</h1>
                <p className="mb-4">Last Updated: May 26, 2025</p>
                <p>
                    MarinePartSystem uses cookies on this website. A cookie is a simple small file that is sent along with pages of this website and stored by your browser on your computer&apos;s hard drive.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Do We Use Cookies?</h2>
                <p className="mb-4">We use cookies for several reasons:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Functional Cookies:</strong> To ensure the website works properly (e.g., remembering your shopping cart).</li>
                    <li><strong>Analytical Cookies:</strong> To analyze and improve website usage via Google Analytics.</li>
                    <li><strong>Marketing Cookies:</strong> To show you relevant advertisements via Google Ads based on your browsing behavior.</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Google Analytics</h2>
                <p>
                    Through our website, a cookie is placed by the American company Google as part of the &quot;Analytics&quot; service. We use this service to track and get reports on how visitors use the website. Google may provide this information to third parties if Google is legally required to do so, or to the extent that third parties process the information on Google&apos;s behalf. We have no influence over this.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Google Ads & Remarketing</h2>
                <p>
                    We use remarketing cookies to show you ads on third-party websites (including Google) after you have visited our site. This helps us bring our products to the attention of visitors who have previously shown interest.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Managing or Disabling Cookies</h2>
                <p>
                    You can block the use of cookies by adjusting the settings in your web browser. More information on enabling, disabling, and deleting cookies can be found in the instructions and/or using the Help function of your browser.
                </p>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes</h2>
                <p>
                    We reserve the right to amend this cookie policy. Changes will be published on this website.
                </p>
            </div>
        </div>
    )
}

export default Content
