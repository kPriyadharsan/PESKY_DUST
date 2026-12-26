import { useState } from 'react';
import { ExternalLink, Save } from 'lucide-react';
import { Link } from 'react-router';
import { useCms } from '../../state/cmsStore.tsx';
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_INPUT_CLS,
  ADMIN_LABEL_CLS,
  ADMIN_TEXTAREA_CLS,
} from './adminStyles.ts';

export function AdminSiteTab({ onFeedback }: { onFeedback: (msg: string) => void }) {
  const { brand, contact, updateBrand, updateContact } = useCms();
  const [brandDraft, setBrandDraft] = useState({ ...brand });
  const [contactDraft, setContactDraft] = useState({
    ...contact,
    intents: contact.intents.map((i) => ({ ...i })),
  });

  function saveAll() {
    updateBrand(brandDraft);
    updateContact(contactDraft);
    onFeedback('Updated brand identity & Contact desk copy live across the site.');
  }

  return (
    <div className="pd-admin-scroll flex h-full min-h-0 flex-col gap-4 overflow-y-auto rounded-2xl border border-white/10 bg-[#14161b] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <p className="tabular-nums-mono text-[10px] tracking-[0.18em] text-brass uppercase">
            Global Copy &amp; Studio Desk
          </p>
          <h2 className="font-display text-lg font-bold text-fg-primary">
            Brand &amp; Contact Settings
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/contact" className={ADMIN_BTN_SECONDARY}>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            <span>Preview /contact</span>
          </Link>
          <button type="button" onClick={saveAll} className={ADMIN_BTN_PRIMARY}>
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save Site Copy</span>
          </button>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#191c22] p-3.5 sm:grid-cols-2">
        <p className="tabular-nums-mono text-[10px] tracking-[0.16em] text-brass uppercase sm:col-span-2">
          Brand Identity
        </p>
        <div>
          <label htmlFor="adm-br-name" className={ADMIN_LABEL_CLS}>Brand Name</label>
          <input id="adm-br-name" value={brandDraft.name} onChange={(e) => setBrandDraft({ ...brandDraft, name: e.target.value })} className={ADMIN_INPUT_CLS} />
        </div>
        <div>
          <label htmlFor="adm-br-tag" className={ADMIN_LABEL_CLS}>Tagline</label>
          <input id="adm-br-tag" value={brandDraft.tagline} onChange={(e) => setBrandDraft({ ...brandDraft, tagline: e.target.value })} className={ADMIN_INPUT_CLS} />
        </div>
        <div>
          <label htmlFor="adm-br-handle" className={ADMIN_LABEL_CLS}>Social Handle (Placeholder)</label>
          <input id="adm-br-handle" value={brandDraft.handlePlaceholder} onChange={(e) => setBrandDraft({ ...brandDraft, handlePlaceholder: e.target.value })} className={ADMIN_INPUT_CLS} />
        </div>
        <div>
          <label htmlFor="adm-br-mail" className={ADMIN_LABEL_CLS}>Email Placeholder</label>
          <input id="adm-br-mail" value={brandDraft.emailPlaceholder} onChange={(e) => setBrandDraft({ ...brandDraft, emailPlaceholder: e.target.value })} className={ADMIN_INPUT_CLS} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="adm-br-notice" className={ADMIN_LABEL_CLS}>Demo Notice Text</label>
          <textarea id="adm-br-notice" rows={2} value={brandDraft.demoNotice} onChange={(e) => setBrandDraft({ ...brandDraft, demoNotice: e.target.value })} className={ADMIN_TEXTAREA_CLS} />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#191c22] p-3.5 sm:grid-cols-2">
        <p className="tabular-nums-mono text-[10px] tracking-[0.16em] text-brass uppercase sm:col-span-2">
          Contact Page Greeting &amp; Pills
        </p>
        <div>
          <label htmlFor="adm-ct-pre" className={ADMIN_LABEL_CLS}>Headline Prefix</label>
          <input id="adm-ct-pre" value={contactDraft.headlinePrefix} onChange={(e) => setContactDraft({ ...contactDraft, headlinePrefix: e.target.value })} className={ADMIN_INPUT_CLS} />
        </div>
        <div>
          <label htmlFor="adm-ct-suf" className={ADMIN_LABEL_CLS}>Headline Suffix</label>
          <input id="adm-ct-suf" value={contactDraft.headlineSuffix} onChange={(e) => setContactDraft({ ...contactDraft, headlineSuffix: e.target.value })} className={ADMIN_INPUT_CLS} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="adm-ct-sub" className={ADMIN_LABEL_CLS}>Desk Subtitle</label>
          <textarea id="adm-ct-sub" rows={2} value={contactDraft.deskSubtitle} onChange={(e) => setContactDraft({ ...contactDraft, deskSubtitle: e.target.value })} className={ADMIN_TEXTAREA_CLS} />
        </div>

        {contactDraft.intents.map((intent, idx) => (
          <div
            key={intent.id}
            className="grid grid-cols-1 gap-2 rounded-xl border border-white/10 bg-[#14161b] p-3 sm:col-span-2 sm:grid-cols-3"
          >
            <div>
              <label htmlFor={`adm-int-lbl-${idx}`} className={ADMIN_LABEL_CLS}>
                Pill {idx + 1} Label
              </label>
              <input
                id={`adm-int-lbl-${idx}`}
                value={intent.label}
                onChange={(e) =>
                  setContactDraft({
                    ...contactDraft,
                    intents: contactDraft.intents.map((item, i) =>
                      i === idx ? { ...item, label: e.target.value } : item,
                    ),
                  })
                }
                className={ADMIN_INPUT_CLS}
              />
            </div>
            <div>
              <label htmlFor={`adm-int-desc-${idx}`} className={ADMIN_LABEL_CLS}>
                Description
              </label>
              <input
                id={`adm-int-desc-${idx}`}
                value={intent.description}
                onChange={(e) =>
                  setContactDraft({
                    ...contactDraft,
                    intents: contactDraft.intents.map((item, i) =>
                      i === idx ? { ...item, description: e.target.value } : item,
                    ),
                  })
                }
                className={ADMIN_INPUT_CLS}
              />
            </div>
            <div>
              <label htmlFor={`adm-int-ph-${idx}`} className={ADMIN_LABEL_CLS}>
                Form Placeholder
              </label>
              <input
                id={`adm-int-ph-${idx}`}
                value={intent.placeholder}
                onChange={(e) =>
                  setContactDraft({
                    ...contactDraft,
                    intents: contactDraft.intents.map((item, i) =>
                      i === idx ? { ...item, placeholder: e.target.value } : item,
                    ),
                  })
                }
                className={ADMIN_INPUT_CLS}
              />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
