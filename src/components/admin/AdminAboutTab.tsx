import { useState } from 'react';
import { ArrowDown, ArrowUp, ExternalLink, Plus, Save, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import type { SpecimenPlateData } from '../../data/plates.ts';
import { useCms } from '../../state/cmsStore.tsx';
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_INPUT_CLS,
  ADMIN_LABEL_CLS,
  ADMIN_TEXTAREA_CLS,
  BUNDLED_ABOUT_IMAGES,
  slugify,
} from './adminStyles.ts';

function clonePlate(plate: SpecimenPlateData): SpecimenPlateData {
  return {
    ...plate,
    narrative: [...plate.narrative],
    annotations: plate.annotations.map((ann) => ({ ...ann })),
  };
}

export function AdminAboutTab({ onFeedback }: { onFeedback: (msg: string) => void }) {
  const { plates, upsertPlate, deletePlate, movePlate } = useCms();
  const [selectedId, setSelectedId] = useState(plates[0]?.id ?? '');
  const [isNew, setIsNew] = useState(false);
  const [draft, setDraft] = useState<SpecimenPlateData>(() =>
    plates[0]
      ? clonePlate(plates[0])
      : {
          id: 'new-plate',
          code: 'PLATE 05',
          chapter: 'Chapter',
          title: 'New Study',
          subtitle: 'Short subtitle.',
          narrative: ['Editorial narrative note.'],
          image: '/images/about/plate-01-origin.webp',
          imageAlt: 'Studio plate image',
          accentHex: '#B8935E',
          annotations: [{ label: 'Note', value: 'Demo value' }],
          coordinate: 'SPEC 05 · STUDY',
        },
  );
  const [narrativeText, setNarrativeText] = useState(() => (plates[0]?.narrative ?? []).join('\n\n'));

  function selectPlate(plate: SpecimenPlateData) {
    setIsNew(false);
    setSelectedId(plate.id);
    setDraft(clonePlate(plate));
    setNarrativeText(plate.narrative.join('\n\n'));
  }

  function startNew() {
    const nextNum = String(plates.length + 1).padStart(2, '0');
    const blank: SpecimenPlateData = {
      id: `plate-${Date.now().toString().slice(-4)}`,
      code: `PLATE ${nextNum}`,
      chapter: 'Archive',
      title: 'New Studio Study',
      subtitle: 'Tactile material note added from Demo Admin.',
      narrative: ['Describe the craft detail or proportion study here.'],
      image: '/images/about/plate-02-material.webp',
      imageAlt: 'Material archive study image',
      accentHex: '#E06D53',
      annotations: [
        { label: 'Source', value: 'Demo Admin CMS' },
        { label: 'Status', value: 'Live in /about contact sheet' },
      ],
      coordinate: `SPEC ${nextNum} · STUDY`,
    };
    setIsNew(true);
    setSelectedId(blank.id);
    setDraft(blank);
    setNarrativeText(blank.narrative.join('\n\n'));
  }

  function handleSave() {
    const safeId = slugify(draft.id || draft.chapter || draft.title);
    if (!safeId || !draft.title.trim()) {
      onFeedback('Plate ID and title are required.');
      return;
    }
    const payload: SpecimenPlateData = {
      ...draft,
      id: safeId,
      narrative: narrativeText
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    };
    upsertPlate(payload, isNew ? undefined : selectedId);
    setSelectedId(payload.id);
    setIsNew(false);
    setDraft(clonePlate(payload));
    onFeedback(`Saved plate "${payload.title}".`);
  }

  function handleDelete() {
    if (plates.length <= 1) {
      onFeedback('Keep at least one contact-sheet plate.');
      return;
    }
    const name = draft.title;
    deletePlate(selectedId);
    const next = plates.find((p) => p.id !== selectedId);
    if (next) selectPlate(next);
    onFeedback(`Deleted plate "${name}".`);
  }

  return (
    <div className="grid h-full min-h-0 grid-cols-1 grid-rows-[auto_1fr] gap-2.5 lg:grid-cols-[260px_1fr] lg:grid-rows-1 lg:gap-3">
      <aside className="flex max-h-36 min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14161b] lg:max-h-none">
        <div className="flex items-center justify-between border-b border-white/10 p-3">
          <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
            35mm Plates ({plates.length})
          </span>
          <button type="button" onClick={startNew} className={ADMIN_BTN_PRIMARY}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>

        <ul className="pd-admin-scroll min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2">
          {plates.map((plate, idx) => (
            <li
              key={plate.id}
              className={`flex items-center gap-2 rounded-xl border p-2 transition-colors ${
                !isNew && plate.id === selectedId
                  ? 'border-brass bg-[#21242c]'
                  : 'border-white/8 bg-white/[0.02]'
              }`}
            >
              <button
                type="button"
                onClick={() => selectPlate(plate)}
                className="min-w-0 flex-1 text-left"
              >
                <p className="tabular-nums-mono text-[10px] text-brass">
                  {plate.code} · {plate.chapter}
                </p>
                <p className="truncate font-display text-xs font-semibold text-fg-primary">
                  {plate.title}
                </p>
              </button>
              <div className="flex flex-col gap-0.5">
                <button
                  type="button"
                  aria-label={`Move ${plate.code} up`}
                  disabled={idx === 0}
                  onClick={() => movePlate(plate.id, -1)}
                  className="text-fg-muted hover:text-brass disabled:opacity-25"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={`Move ${plate.code} down`}
                  disabled={idx === plates.length - 1}
                  onClick={() => movePlate(plate.id, 1)}
                  className="text-fg-muted hover:text-brass disabled:opacity-25"
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </aside>

      <div className="pd-admin-scroll flex min-h-0 flex-col gap-3 overflow-y-auto rounded-2xl border border-white/10 bg-[#14161b] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <p className="tabular-nums-mono text-[10px] tracking-[0.18em] text-brass uppercase">
              {isNew ? 'New Contact-Sheet Plate' : `Editing · ${draft.code}`}
            </p>
            <h2 className="font-display text-lg font-bold text-fg-primary">{draft.title}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/about" className={ADMIN_BTN_SECONDARY}>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
              <span>Preview /about</span>
            </Link>
            {!isNew && (
              <button
                type="button"
                disabled={plates.length <= 1}
                onClick={handleDelete}
                className={ADMIN_BTN_DANGER}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            )}
            <button type="button" onClick={handleSave} className={ADMIN_BTN_PRIMARY}>
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Plate</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="adm-pl-code" className={ADMIN_LABEL_CLS}>Code</label>
            <input id="adm-pl-code" value={draft.code} onChange={(e) => setDraft({ ...draft, code: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div>
            <label htmlFor="adm-pl-chap" className={ADMIN_LABEL_CLS}>Chapter</label>
            <input id="adm-pl-chap" value={draft.chapter} onChange={(e) => setDraft({ ...draft, chapter: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div>
            <label htmlFor="adm-pl-coord" className={ADMIN_LABEL_CLS}>Coordinate</label>
            <input id="adm-pl-coord" value={draft.coordinate} onChange={(e) => setDraft({ ...draft, coordinate: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="adm-pl-title" className={ADMIN_LABEL_CLS}>Title</label>
            <input id="adm-pl-title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div>
            <label htmlFor="adm-pl-accent" className={ADMIN_LABEL_CLS}>Accent Hex</label>
            <input id="adm-pl-accent" value={draft.accentHex} onChange={(e) => setDraft({ ...draft, accentHex: e.target.value })} className={`${ADMIN_INPUT_CLS} font-mono`} />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="adm-pl-sub" className={ADMIN_LABEL_CLS}>Subtitle</label>
            <input id="adm-pl-sub" value={draft.subtitle} onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="adm-pl-img" className={ADMIN_LABEL_CLS}>Image Path / URL</label>
            <input id="adm-pl-img" list="bundled-about-images" value={draft.image} onChange={(e) => setDraft({ ...draft, image: e.target.value })} className={`${ADMIN_INPUT_CLS} font-mono`} />
            <datalist id="bundled-about-images">
              {BUNDLED_ABOUT_IMAGES.map((p) => (
                <option key={p} value={p} />
              ))}
            </datalist>
          </div>
          <div>
            <label htmlFor="adm-pl-alt" className={ADMIN_LABEL_CLS}>Image Alt Text</label>
            <input id="adm-pl-alt" value={draft.imageAlt} onChange={(e) => setDraft({ ...draft, imageAlt: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="adm-pl-narr" className={ADMIN_LABEL_CLS}>Narrative Paragraphs (blank line between)</label>
            <textarea id="adm-pl-narr" rows={4} value={narrativeText} onChange={(e) => setNarrativeText(e.target.value)} className={ADMIN_TEXTAREA_CLS} />
          </div>
        </div>
      </div>
    </div>
  );
}
