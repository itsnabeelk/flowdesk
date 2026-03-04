import { Injectable, Inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class SeoService {

    constructor(
        private title: Title,
        private meta: Meta,
        @Inject(DOCUMENT) private dom: Document
    ) { }

    updateSEO(data: {
        title: string;
        description?: string;
        keywords?: string;
        image?: string;
        url?: string;
    }) {

        // ===============================
        // Title
        // ===============================
        this.title.setTitle(data.title);

        // ===============================
        // Basic Meta
        // ===============================
        this.updateName('description', data.description);
        this.updateName('keywords', data.keywords);

        // Robots (good practice)
        this.updateName('robots', 'index, follow');

        // ===============================
        // Open Graph (Facebook / WhatsApp / LinkedIn)
        // ===============================
        this.updateProp('og:title', data.title);
        this.updateProp('og:description', data.description);
        this.updateProp('og:type', 'website');

        if (data.image) {
            this.updateProp('og:image', data.image);
        }

        if (data.url) {
            this.updateProp('og:url', data.url);
        }

        this.updateProp('og:site_name', 'Your Website Name');

        // ===============================
        // Twitter
        // ===============================
        this.updateName('twitter:card', 'summary_large_image');
        this.updateName('twitter:title', data.title);
        this.updateName('twitter:description', data.description);

        if (data.image) {
            this.updateName('twitter:image', data.image);
        }

        // ===============================
        // Canonical
        // ===============================
        if (data.url) {
            this.setCanonical(data.url);
        }
    }

    // --------------------------------
    // Helper: update name meta
    // --------------------------------
    private updateName(name: string, content?: string) {
        if (!content) return;

        this.meta.updateTag({
            name,
            content
        });
    }

    // --------------------------------
    // Helper: update property meta
    // --------------------------------
    private updateProp(property: string, content?: string) {
        if (!content) return;

        this.meta.updateTag({
            property,
            content
        });
    }

    // --------------------------------
    // Canonical
    // --------------------------------
    private setCanonical(url: string) {

        let link: HTMLLinkElement =
            this.dom.querySelector("link[rel='canonical']") ||
            this.dom.createElement('link');

        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', url);

        if (!link.parentNode) {
            this.dom.head.appendChild(link);
        }
    }
}