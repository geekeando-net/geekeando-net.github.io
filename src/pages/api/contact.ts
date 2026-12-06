import type { APIRoute } from 'astro';
import { Resend } from 'resend';

const ALLOWED_ORIGINS = new Set([
    'https://geekeando.net',
    'https://www.geekeando.net',
    'https://pedrocarranza.com',
    'https://www.pedrocarranza.com',
    'http://localhost:4321',
]);
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

function jsonResponse(body: object, status: number, headers?: Headers) {
    const responseHeaders = new Headers(headers);
    responseHeaders.set('Content-Type', 'application/json; charset=utf-8');
    return new Response(JSON.stringify(body), { status, headers: responseHeaders });
}

function isAllowedOrigin(request: Request) {
    const origin = request.headers.get('origin');
    if (!origin) return false;

    try {
        return ALLOWED_ORIGINS.has(new URL(origin).origin);
    } catch {
        return false;
    }
}

function getCorsHeaders(origin: string) {
    return new Headers({
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        Vary: 'Origin',
    });
}

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    })[character] ?? character);
}

export const OPTIONS: APIRoute = async ({ request }) => {
    const origin = request.headers.get('origin');
    if (!origin || !isAllowedOrigin(request)) {
        return jsonResponse({ error: 'ORIGIN_NOT_ALLOWED' }, 403);
    }

    return new Response(null, { status: 204, headers: getCorsHeaders(origin) });
};

export const POST: APIRoute = async ({ request }) => {
    const origin = request.headers.get('origin');
    if (!origin || !isAllowedOrigin(request)) {
        return jsonResponse({ error: 'ORIGIN_NOT_ALLOWED' }, 403);
    }

    const headers = getCorsHeaders(origin);
    if (!request.headers.get('content-type')?.startsWith('multipart/form-data')) {
        return jsonResponse({ error: 'INVALID_CONTENT_TYPE' }, 415, headers);
    }

    const resendApiKey = import.meta.env.RESEND_API_KEY;
    const turnstileSecretKey = import.meta.env.TURNSTILE_SECRET_KEY;
    if (!resendApiKey || !turnstileSecretKey) {
        console.error('Contact endpoint configuration is incomplete.');
        return jsonResponse({ error: 'SERVICE_UNAVAILABLE' }, 503, headers);
    }

    try {
        const data = await request.formData();
        const token = data.get('cf-turnstile-response');
        const name = data.get('name');
        const email = data.get('email');
        const message = data.get('message');
        const projectType = data.get('project_type');
        const isPriority = data.get('priority') === 'true';

        if (
            typeof token !== 'string' ||
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof message !== 'string' ||
            !token ||
            !name.trim() ||
            name.length > MAX_NAME_LENGTH ||
            !email ||
            email.length > MAX_EMAIL_LENGTH ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            !message.trim() ||
            message.length > MAX_MESSAGE_LENGTH ||
            (typeof projectType !== 'string' && projectType !== null)
        ) {
            return jsonResponse({ error: 'INVALID_INPUT' }, 400, headers);
        }

        const verifyResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ secret: turnstileSecretKey, response: token }),
        });
        if (!verifyResponse.ok) {
            console.error('Turnstile verification request failed.', { status: verifyResponse.status });
            return jsonResponse({ error: 'VERIFICATION_UNAVAILABLE' }, 503, headers);
        }

        const outcome = await verifyResponse.json() as { success?: boolean };
        if (!outcome.success) {
            return jsonResponse({ error: 'BOT_DETECTED' }, 403, headers);
        }

        const resend = new Resend(resendApiKey);
        const subject = isPriority
            ? `[Geekeando] Uplink prioritario: ${name}`
            : `[Geekeando] Nuevo contacto: ${name}`;
        const adminResult = await resend.emails.send({
            from: 'Geekeando Lab <lab@geekeando.net>',
            to: 'lab@geekeando.net',
            replyTo: email,
            subject,
            html: `
                <strong>Origen:</strong> ${escapeHtml(origin)}<br>
                <strong>De:</strong> ${escapeHtml(name)}<br>
                <strong>Email:</strong> ${escapeHtml(email)}<br>
                <strong>Tipo:</strong> ${escapeHtml(projectType || 'General')}<br><br>
                <strong>Mensaje:</strong><br>${escapeHtml(message).replace(/\n/g, '<br>')}
            `,
        });

        if (adminResult.error) {
            console.error('Resend rejected the contact notification.', adminResult.error);
            return jsonResponse({ error: 'DELIVERY_FAILED' }, 502, headers);
        }

        return jsonResponse({ message: 'OK' }, 200, headers);
    } catch (error) {
        console.error('Contact endpoint failed.', error);
        return jsonResponse({ error: 'SERVER_ERROR' }, 500, headers);
    }
};
