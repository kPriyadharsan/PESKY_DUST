import { useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { CMS_STORAGE_KEY, useCms } from '../../state/cmsStore.tsx';
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_LABEL_CLS,
  ADMIN_TEXTAREA_CLS,
} from './adminStyles.ts';

export function AdminBackupTab({ onFeedback }: { onFeedback: (msg: string) => void }) {
  const { snapshot, products, bestSellerSkus, plates, films, importSnapshotJson, resetAllDefaults } =
    useCms();
  const [importText, setImportText] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const totalSkus = products.reduce((sum, p) => sum + p.variants.length, 0);

  function handleDownload() {
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pesky-dust-cms.json';
    a.click();
    URL.revokeObjectURL(url);
    onFeedback('Exported pesky-dust-cms.json.');
  }

  function handleImport() {
    const res = importSnapshotJson(importText);
    if (res.ok) {
      setImportText('');
      onFeedback('Imported CMS snapshot successfully.');
    } else {
      onFeedback(res.error ?? 'Failed to import JSON.');
    }
  }

  function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const res = importSnapshotJson(content);
      if (res.ok) {
        onFeedback(`Imported "${file.name}".`);
      } else {
        onFeedback(res.error ?? 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="pd-admin-scroll grid h-full min-h-0 grid-cols-1 gap-3 overflow-y-auto lg:grid-cols-2">
      <section className="space-y-4 rounded-2xl border border-white/10 bg-[#14161b] p-4">
        <div>
          <p className="tabular-nums-mono text-[10px] tracking-[0.18em] text-brass uppercase">
            Local Snapshot Status
          </p>
          <h2 className="mt-0.5 font-display text-lg font-bold text-fg-primary">
            Backup &amp; Restore
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
            Every edit inside this panel persists only in your browser&apos;s{' '}
            <code className="text-brass">{CMS_STORAGE_KEY}</code> key. There is no server database,
            backend authentication, or external transmission.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {[
            { label: 'Families', value: products.length },
            { label: 'Variant SKUs', value: totalSkus },
            { label: 'Best Sellers', value: bestSellerSkus.length },
            { label: 'About Plates', value: plates.length },
            { label: 'VHS Tapes', value: films.length },
            { label: 'Schema', value: 'v1' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-[#191c22] px-3 py-2.5"
            >
              <dt className="tabular-nums-mono text-[9px] tracking-[0.16em] text-fg-muted uppercase">
                {item.label}
              </dt>
              <dd className="mt-0.5 font-display text-lg font-bold text-fg-primary">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleDownload} className={ADMIN_BTN_PRIMARY}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download JSON</span>
          </button>

          <label className={`${ADMIN_BTN_SECONDARY} cursor-pointer`}>
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Upload JSON File</span>
            <input type="file" accept="application/json" onChange={handleFileUpload} className="sr-only" />
          </label>
        </div>

        <div className="border-t border-white/10 pt-3">
          {confirmReset ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#F4A18D]">Restore original catalog &amp; copy?</span>
              <button
                type="button"
                onClick={() => {
                  resetAllDefaults();
                  setConfirmReset(false);
                  onFeedback('Restored all PESKY DUST defaults.');
                }}
                className={ADMIN_BTN_DANGER}
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className={ADMIN_BTN_SECONDARY}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirmReset(true)} className={ADMIN_BTN_DANGER}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset All to Defaults</span>
            </button>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#14161b] p-4">
        <label htmlFor="adm-json-import" className={ADMIN_LABEL_CLS}>
          Paste JSON Snapshot to Import
        </label>
        <textarea
          id="adm-json-import"
          rows={10}
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          placeholder='{"v": 1, "brand": {...}, "products": [...], ...}'
          className={`${ADMIN_TEXTAREA_CLS} min-h-48 flex-1 font-mono text-[11px]`}
        />
        <div className="flex justify-end">
          <button
            type="button"
            disabled={!importText.trim()}
            onClick={handleImport}
            className={ADMIN_BTN_PRIMARY}
          >
            Validate &amp; Import
          </button>
        </div>
      </section>
    </div>
  );
}
