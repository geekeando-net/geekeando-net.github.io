import { describe, expect, it } from 'vitest';
import {
    getContactCorsHeaders,
    isAllowedContactOrigin,
} from './contact-policy';

describe('contact origin policy', () => {
    it.each([
        'https://geekeando.net',
        'https://www.geekeando.net',
        'https://pedrocarranza.com',
        'https://www.pedrocarranza.com',
        'http://localhost:4321',
    ])('allows %s', (origin) => {
        expect(isAllowedContactOrigin(origin)).toBe(true);
    });

    it.each([
        null,
        '',
        'not-a-url',
        'https://evil.example',
        'https://pedrocarranza.com.evil.example',
        'http://pedrocarranza.com',
    ])('rejects %s', (origin) => {
        expect(isAllowedContactOrigin(origin)).toBe(false);
    });

    it('creates restrictive CORS headers for the accepted origin', () => {
        const headers = getContactCorsHeaders('https://pedrocarranza.com');

        expect(headers.get('Access-Control-Allow-Origin')).toBe('https://pedrocarranza.com');
        expect(headers.get('Access-Control-Allow-Methods')).toBe('POST, OPTIONS');
        expect(headers.get('Access-Control-Allow-Headers')).toBe('Content-Type');
        expect(headers.get('Vary')).toBe('Origin');
    });
});
