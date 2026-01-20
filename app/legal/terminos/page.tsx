import { generateMetadata as generateMeta } from '@/lib/seo';

/**
 * Terms of Service Page
 */

export const metadata = generateMeta({
    title: 'Términos y Condiciones',
    description: 'Términos y condiciones de uso de la plataforma Alfred.',
    path: '/legal/terminos',
});

export default function TerminosPage() {
    return (
        <div className="min-h-screen py-16 md:py-24">
            <div className="container-lg">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl md:text-4xl font-black text-white mb-8">
                        Términos y Condiciones
                    </h1>

                    <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-white/70 prose-li:text-white/70">
                        <p className="text-white/60 text-sm mb-8">
                            Última actualización: Enero 2024
                        </p>

                        <h2>1. Aceptación de los términos</h2>
                        <p>
                            Al usar Alfred, aceptas estos términos y condiciones. Si no estás de
                            acuerdo, no uses la plataforma.
                        </p>

                        <h2>2. Descripción del servicio</h2>
                        <p>
                            Alfred es una plataforma que conecta a propietarios de vehículos con
                            proveedores de servicios de mantenimiento automotriz. Alfred actúa
                            como intermediario y no es el prestador directo de los servicios.
                        </p>

                        <h2>3. Registro y cuenta</h2>
                        <p>
                            Para usar Alfred debes crear una cuenta con información veraz. Eres
                            responsable de mantener la confidencialidad de tu cuenta y contraseña.
                        </p>

                        <h2>4. Uso del servicio</h2>
                        <p>Te comprometes a:</p>
                        <ul>
                            <li>Proporcionar información precisa</li>
                            <li>No usar la plataforma para fines ilegales</li>
                            <li>No interferir con el funcionamiento del servicio</li>
                            <li>Respetar a los proveedores de servicios</li>
                        </ul>

                        <h2>5. Servicios y pagos</h2>
                        <p>
                            Los precios de los servicios son establecidos por los proveedores.
                            Alfred puede cobrar una comisión por facilitar la transacción.
                            Los pagos se procesan de forma segura a través de nuestros
                            procesadores de pago autorizados.
                        </p>

                        <h2>6. Garantías</h2>
                        <p>
                            Las garantías de los servicios son proporcionadas según las políticas
                            de cada proveedor. Alfred respalda las garantías acordadas y ayuda
                            a resolver disputas.
                        </p>

                        <h2>7. Limitación de responsabilidad</h2>
                        <p>
                            Alfred no es responsable por daños indirectos o consecuentes. Nuestra
                            responsabilidad se limita al monto pagado por el servicio en cuestión.
                        </p>

                        <h2>8. Modificaciones</h2>
                        <p>
                            Podemos modificar estos términos en cualquier momento. Los cambios
                            serán notificados a través de la plataforma.
                        </p>

                        <h2>9. Ley aplicable</h2>
                        <p>
                            Estos términos se rigen por las leyes de la República de Colombia.
                            Cualquier disputa será resuelta en los tribunales de Bogotá.
                        </p>

                        <h2>10. Contacto</h2>
                        <p>
                            Para preguntas sobre estos términos, contáctanos en:{' '}
                            <a href="mailto:legal@alfred.co" className="text-[var(--color-lime)]">
                                legal@alfred.co
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
