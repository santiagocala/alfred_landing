import { generateMetadata as generateMeta } from '@/lib/seo';

/**
 * Privacy Policy Page
 */

export const metadata = generateMeta({
    title: 'Política de Privacidad',
    description: 'Conoce cómo Alfred maneja y protege tu información personal.',
    path: '/legal/privacidad',
});

export default function PrivacidadPage() {
    return (
        <div className="min-h-screen py-16 md:py-24">
            <div className="container-lg">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl md:text-4xl font-black text-white mb-8">
                        Política de Privacidad
                    </h1>

                    <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-white/70 prose-li:text-white/70">
                        <p className="text-white/60 text-sm mb-8">
                            Última actualización: Enero 2024
                        </p>

                        <h2>1. Información que recopilamos</h2>
                        <p>
                            En Alfred recopilamos información que nos proporcionas directamente,
                            incluyendo:
                        </p>
                        <ul>
                            <li>Nombre y datos de contacto</li>
                            <li>Información de tu vehículo (placa, marca, modelo)</li>
                            <li>Historial de servicios</li>
                            <li>Datos de pago</li>
                        </ul>

                        <h2>2. Cómo usamos tu información</h2>
                        <p>Utilizamos la información recopilada para:</p>
                        <ul>
                            <li>Proporcionar y mejorar nuestros servicios</li>
                            <li>Enviar recordatorios de mantenimiento</li>
                            <li>Procesar pagos y transacciones</li>
                            <li>Comunicarnos contigo sobre tu cuenta</li>
                            <li>Cumplir con obligaciones legales</li>
                        </ul>

                        <h2>3. Compartir información</h2>
                        <p>
                            Compartimos tu información únicamente con los proveedores de servicios
                            (talleres) necesarios para completar tus solicitudes. No vendemos tu
                            información personal a terceros.
                        </p>

                        <h2>4. Seguridad</h2>
                        <p>
                            Implementamos medidas de seguridad técnicas y organizativas para
                            proteger tu información personal contra acceso no autorizado,
                            alteración o destrucción.
                        </p>

                        <h2>5. Tus derechos</h2>
                        <p>Tienes derecho a:</p>
                        <ul>
                            <li>Acceder a tu información personal</li>
                            <li>Rectificar datos inexactos</li>
                            <li>Solicitar la eliminación de tus datos</li>
                            <li>Oponerte al procesamiento de tus datos</li>
                        </ul>

                        <h2>6. Contacto</h2>
                        <p>
                            Para ejercer tus derechos o hacer preguntas sobre esta política,
                            contáctanos en:{' '}
                            <a href="mailto:privacidad@alfred.co" className="text-[var(--color-lime)]">
                                privacidad@alfred.co
                            </a>
                        </p>

                        <h2>7. Cambios a esta política</h2>
                        <p>
                            Podemos actualizar esta política periódicamente. Te notificaremos
                            sobre cambios significativos a través de la app o por correo
                            electrónico.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
