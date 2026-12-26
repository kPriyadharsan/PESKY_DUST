import { BRAND } from '../lib/brand.ts';
import type { InquiryIntent } from '../components/contact/MockInquiryForm.tsx';

export interface BrandCopySettings {
  name: string;
  tagline: string;
  emailPlaceholder: string;
  handlePlaceholder: string;
  demoNotice: string;
}

export interface ContactCopySettings {
  headlinePrefix: string;
  headlineSuffix: string;
  deskSubtitle: string;
  clockNote: string;
  intents: InquiryIntent[];
}

export const DEFAULT_BRAND_COPY: BrandCopySettings = {
  name: BRAND.name,
  tagline: BRAND.tagline,
  emailPlaceholder: BRAND.emailPlaceholder,
  handlePlaceholder: BRAND.handlePlaceholder,
  demoNotice: BRAND.demoNotice,
};

export const DEFAULT_BEST_SELLER_SKUS: readonly string[] = [
  'PD-FW-01', // Fold Bi-Wallet — Smoked Umber
  'PD-AS-01', // Arc Card Sleeve — Raw Parchment
  'PD-TS-01', // Transit Sling — Graphite
  'PD-KT-01', // Key Tether 02 — Saddle Tan
  'PD-SC-01', // Six-Panel Cap — Mineral Blue
];

export const DEFAULT_CONTACT_COPY: ContactCopySettings = {
  headlinePrefix: 'Hey there! How can we assist you on this',
  headlineSuffix: 'from our studio desk?',
  deskSubtitle:
    'Pick a topic below to preview the validated fictional inquiry flow. No messages are transmitted, emailed, or stored on any server.',
  clockNote: 'Local client clock greeting only — zero IP geolocation or server tracking.',
  intents: [
    {
      id: 'product',
      label: 'Submit an idea',
      description: 'Suggest a leather object, pocket carry hardware, or colorway edition.',
      placeholder: 'Describe the object concept, dimensions, or material finish...',
    },
    {
      id: 'feedback',
      label: 'Say hi',
      description: 'Share notes on typography, motion, showcase speed, or overall craft.',
      placeholder: 'Thoughts on the showcase transitions or Studio Lab tools...',
    },
    {
      id: 'issue',
      label: 'Report a problem',
      description: 'Flag a layout quirk, contrast edge case, or keyboard focus issue.',
      placeholder: 'Describe the viewport size and route where the issue appeared...',
    },
  ],
};
