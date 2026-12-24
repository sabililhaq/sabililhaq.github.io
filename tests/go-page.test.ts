import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GO_LINKS } from '../src/data/go';

const indexPath = fileURLToPath(new URL('../src/pages/go/index.astro', import.meta.url));
const redirectPath = fileURLToPath(new URL('../src/pages/go/[id].astro', import.meta.url));
const slugPagePath = fileURLToPath(new URL('../src/pages/[slug].astro', import.meta.url));
const headerLinkPath = fileURLToPath(new URL('../src/components/HeaderLink.astro', import.meta.url));

describe('go forwarder', () => {
	it('defines unique ids and absolute http(s) target URLs', () => {
		const ids = new Set<string>();
		expect(GO_LINKS.length).toBeGreaterThan(0);
		for (const link of GO_LINKS) {
			expect(link.id).toMatch(/^[a-zA-Z0-9_-]+$/);
			expect(ids.has(link.id)).toBe(false);
			ids.add(link.id);
			expect(link.url).toMatch(/^https?:\/\//);
			expect(link.label.length).toBeGreaterThan(0);
		}
	});

	it('renders the /go index from GO_LINKS', () => {
		const source = readFileSync(indexPath, 'utf-8');
		expect(source).toContain('GO_LINKS');
		expect(source).toContain('noindex');
		expect(source).toContain('/go/${link.id}');
	});

	it('emits static redirect pages with meta refresh, JS replace, and fallback link', () => {
		const source = readFileSync(redirectPath, 'utf-8');
		expect(source).toContain('getStaticPaths');
		expect(source).toContain('http-equiv="refresh"');
		expect(source).toContain('window.location.replace(target)');
		expect(source).toContain('noindex');
		expect(source).toContain('href={link.url}');
	});

	it('reserves the go slug so blog posts cannot take /go', () => {
		expect(readFileSync(slugPagePath, 'utf-8')).toContain("'go'");
		expect(readFileSync(headerLinkPath, 'utf-8')).toContain("'go'");
	});
});
