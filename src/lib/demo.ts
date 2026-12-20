/**
 * Versión demo (proyecto de portafolio).
 * Con NEXT_PUBLIC_DEMO_MODE=true:
 *  - cualquiera puede crear una cuenta en /registro, sin pago;
 *  - todo usuario activo entra al panel sin revisar suscripción;
 *  - se muestra el aviso "Versión demo · proyecto de portafolio".
 */
export const isDemoMode = () => process.env.NEXT_PUBLIC_DEMO_MODE === "true";
