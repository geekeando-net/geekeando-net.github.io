import { describe, expect, it } from 'vitest';
import navigation from './stringsNavigation';

const appPaths = new Set([
    '/',
    '/about',
    '/blog',
    '/contact',
    '/faq',
    '/gallery',
    '/projects',
    '/projects/arduino',
    '/uplink',
]);

describe('navigation contract', () => {
    it('uses known application paths for header links', () => {
        for (const link of navigation.navBarLinks) {
            expect(appPaths.has(link.url), `Unknown header path: ${link.url}`).toBe(true);
        }
    });

    it('uses known application paths for footer links', () => {
        for (const section of navigation.footerLinks) {
            for (const link of section.links) {
                expect(link.external).toBe(false);
                expect(appPaths.has(link.url), `Unknown footer path: ${link.url}`).toBe(true);
            }
        }
    });

    it('keeps social links external and absolute', () => {
        for (const link of navigation.socialLinks) {
            expect(link.url).toMatch(/^https:\/\//);
        }
    });

    it('uses the migrated De Bits a Bots blog route instead of an internal duplicate', () => {
        const blogLink = navigation.navBarLinks.find((link) => link.name === 'Blog');
        expect(blogLink?.url).toBe('/blog');
    });
});
