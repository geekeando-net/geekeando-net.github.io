export const ALLOWED_CONTACT_ORIGINS = new Set([
    'https://geekeando.net',
    'https://www.geekeando.net',
    'https://pedrocarranza.com',
    'https://www.pedrocarranza.com',
    'http://localhost:4321',
]);

export function isAllowedContactOrigin(origin: string | null) {
    if (!origin) return false;

    try {
        return ALLOWED_CONTACT_ORIGINS.has(new URL(origin).origin);
    } catch {
        return false;
    }
}

export function getContactCorsHeaders(origin: string) {
    return new Headers({
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        Vary: 'Origin',
    });
}
