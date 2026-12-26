import { useState } from 'react';
import { ExternalLink, Plus, Save, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import type { FilmEssay } from '../../data/films.ts';
import { useCms } from '../../state/cmsStore.tsx';
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_INPUT_CLS,
  ADMIN_LABEL_CLS,
  BUNDLED_FILM_IMAGES,
  slugify,
} from './adminStyles.ts';

function cloneFilm(essay: FilmEssay): FilmEssay {
  return {
    ...essay,
    frames: [
      {
        ...essay.frames[0],
        motionScale: [...essay.frames[0].motionScale] as [number, number],
        motionPanX: [...essay.frames[0].motionPanX] as [number, number],
      },
      {
        ...essay.frames[1],
        motionScale: [...essay.frames[1].motionScale] as [number, number],
        motionPanX: [...essay.frames[1].motionPanX] as [number, number],
      },
    ],
  };
}

export function AdminFilmsTab({ onFeedback }: { onFeedback: (msg: string) => void }) {
  const { films, upsertFilm, deleteFilm } = useCms();
  const [selectedId, setSelectedId] = useState(films[0]?.id ?? '');
  const [isNew, setIsNew] = useState(false);
  const [draft, setDraft] = useState<FilmEssay>(() =>
    films[0]
      ? cloneFilm(films[0])
      : {
          id: 'new-reel',
          code: 'REEL 04',
          title: 'New Tape',
          subtitle: 'Short visual essay subtitle.',
          durationLabel: '00:12',
          frameDurationMs: 6000,
          accentHex: '#B8935E',
          frames: [
            {
              image: '/images/films/film-01-frame-a.webp',
              alt: 'Frame 1 image',
              caption: 'Opening caption.',
              technicalNote: 'DEMO FRAME 01',
              motionScale: [1.0, 1.06],
              motionPanX: [-1.0, 1.0],
            },
            {
              image: '/images/films/film-01-frame-b.webp',
              alt: 'Frame 2 image',
              caption: 'Closing caption.',
              technicalNote: 'DEMO FRAME 02',
              motionScale: [1.06, 1.0],
              motionPanX: [1.0, -1.0],
            },
          ],
        },
  );

  function selectFilm(essay: FilmEssay) {
    setIsNew(false);
    setSelectedId(essay.id);
    setDraft(cloneFilm(essay));
  }

  function startNew() {
    const nextNum = String(films.length + 1).padStart(2, '0');
    const blank: FilmEssay = {
      id: `reel-${Date.now().toString().slice(-4)}`,
      code: `REEL ${nextNum}`,
      title: 'Studio Tape',
      subtitle: 'Custom VHS visual essay added from Demo Admin.',
      durationLabel: '00:12',
      frameDurationMs: 6000,
      accentHex: '#C2845A',
      frames: [
        {
          image: '/images/films/film-02-frame-a.webp',
          alt: 'First frame study',
          caption: 'First frame study caption.',
          technicalNote: `REEL ${nextNum} · FRAME A`,
          motionScale: [1.0, 1.06],
          motionPanX: [-1.0, 1.0],
        },
        {
          image: '/images/films/film-02-frame-b.webp',
          alt: 'Second frame study',
          caption: 'Second frame study caption.',
          technicalNote: `REEL ${nextNum} · FRAME B`,
          motionScale: [1.06, 1.0],
          motionPanX: [1.0, -1.0],
        },
      ],
    };
    setIsNew(true);
    setSelectedId(blank.id);
    setDraft(blank);
  }

  function updateFrame(idx: 0 | 1, patch: Partial<FilmEssay['frames'][0]>) {
    setDraft((prev) => {
      const nextFrames = [prev.frames[0], prev.frames[1]] as [
        FilmEssay['frames'][0],
        FilmEssay['frames'][1],
      ];
      nextFrames[idx] = { ...nextFrames[idx], ...patch };
      return { ...prev, frames: nextFrames };
    });
  }

  function handleSave() {
    const safeId = slugify(draft.id || draft.title);
    if (!safeId || !draft.title.trim()) {
      onFeedback('Tape ID and title are required.');
      return;
    }
    const payload: FilmEssay = { ...draft, id: safeId };
    upsertFilm(payload, isNew ? undefined : selectedId);
    setSelectedId(payload.id);
    setIsNew(false);
    setDraft(cloneFilm(payload));
    onFeedback(`Saved VHS tape "${payload.title}".`);
  }

  function handleDelete() {
    if (films.length <= 1) {
      onFeedback('Keep at least one VHS cassette in Motion Pictures.');
      return;
    }
    const name = draft.title;
    deleteFilm(selectedId);
    const next = films.find((f) => f.id !== selectedId);
    if (next) selectFilm(next);
    onFeedback(`Deleted tape "${name}".`);
  }

  return (
    <div className="grid h-full min-h-0 grid-cols-1 grid-rows-[auto_1fr] gap-2.5 lg:grid-cols-[260px_1fr] lg:grid-rows-1 lg:gap-3">
      <aside className="flex max-h-36 min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14161b] lg:max-h-none">
        <div className="flex items-center justify-between border-b border-white/10 p-3">
          <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
            VHS Tapes ({films.length})
          </span>
          <button type="button" onClick={startNew} className={ADMIN_BTN_PRIMARY}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>
        <ul className="pd-admin-scroll min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2">
          {films.map((essay) => (
            <li key={essay.id}>
              <button
                type="button"
                onClick={() => selectFilm(essay)}
                className={`flex w-full items-center gap-2.5 rounded-xl border p-2 text-left transition-colors ${
                  !isNew && essay.id === selectedId
                    ? 'border-brass bg-[#21242c]'
                    : 'border-white/8 bg-white/[0.02] hover:border-white/25'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-8 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: essay.accentHex }}
                />
                <div className="min-w-0 flex-1">
                  <p className="tabular-nums-mono text-[10px] text-brass">
                    {essay.code} · {essay.durationLabel}
                  </p>
                  <p className="truncate font-display text-xs font-semibold text-fg-primary">
                    {essay.title}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="pd-admin-scroll flex min-h-0 flex-col gap-3 overflow-y-auto rounded-2xl border border-white/10 bg-[#14161b] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <p className="tabular-nums-mono text-[10px] tracking-[0.18em] text-brass uppercase">
              {isNew ? 'New VHS Cassette' : `Editing · ${draft.code}`}
            </p>
            <h2 className="font-display text-lg font-bold text-fg-primary">{draft.title}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/films" className={ADMIN_BTN_SECONDARY}>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
              <span>Preview /films</span>
            </Link>
            {!isNew && (
              <button
                type="button"
                disabled={films.length <= 1}
                onClick={handleDelete}
                className={ADMIN_BTN_DANGER}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            )}
            <button type="button" onClick={handleSave} className={ADMIN_BTN_PRIMARY}>
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Tape</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="adm-film-code" className={ADMIN_LABEL_CLS}>Reel Code</label>
            <input id="adm-film-code" value={draft.code} onChange={(e) => setDraft({ ...draft, code: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="adm-film-title" className={ADMIN_LABEL_CLS}>Tape Title</label>
            <input id="adm-film-title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div>
            <label htmlFor="adm-film-accent" className={ADMIN_LABEL_CLS}>Spine Accent Hex</label>
            <input id="adm-film-accent" value={draft.accentHex} onChange={(e) => setDraft({ ...draft, accentHex: e.target.value })} className={`${ADMIN_INPUT_CLS} font-mono`} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="adm-film-sub" className={ADMIN_LABEL_CLS}>Subtitle</label>
            <input id="adm-film-sub" value={draft.subtitle} onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })} className={ADMIN_INPUT_CLS} />
          </div>
          <div>
            <label htmlFor="adm-film-dur" className={ADMIN_LABEL_CLS}>Duration Label</label>
            <input id="adm-film-dur" value={draft.durationLabel} onChange={(e) => setDraft({ ...draft, durationLabel: e.target.value })} className={`${ADMIN_INPUT_CLS} tabular-nums-mono`} />
          </div>
          <div>
            <label htmlFor="adm-film-ms" className={ADMIN_LABEL_CLS}>Frame ms</label>
            <input
              id="adm-film-ms"
              type="number"
              min={1500}
              step={500}
              value={draft.frameDurationMs}
              onChange={(e) =>
                setDraft({ ...draft, frameDurationMs: Math.max(1500, Number(e.target.value) || 6000) })
              }
              className={`${ADMIN_INPUT_CLS} tabular-nums-mono`}
            />
          </div>
        </div>

        <datalist id="bundled-film-images">
          {BUNDLED_FILM_IMAGES.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>

        {([0, 1] as const).map((idx) => {
          const frame = draft.frames[idx];
          return (
            <section
              key={idx}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#191c22] p-3.5 sm:grid-cols-2"
            >
              <p className="tabular-nums-mono text-[10px] tracking-[0.16em] text-brass uppercase sm:col-span-2">
                Frame 0{idx + 1}
              </p>
              <div>
                <label htmlFor={`adm-f${idx}-img`} className={ADMIN_LABEL_CLS}>Image Path / URL</label>
                <input
                  id={`adm-f${idx}-img`}
                  list="bundled-film-images"
                  value={frame.image}
                  onChange={(e) => updateFrame(idx, { image: e.target.value })}
                  className={`${ADMIN_INPUT_CLS} font-mono`}
                />
              </div>
              <div>
                <label htmlFor={`adm-f${idx}-tech`} className={ADMIN_LABEL_CLS}>Technical Note</label>
                <input
                  id={`adm-f${idx}-tech`}
                  value={frame.technicalNote}
                  onChange={(e) => updateFrame(idx, { technicalNote: e.target.value })}
                  className={ADMIN_INPUT_CLS}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`adm-f${idx}-cap`} className={ADMIN_LABEL_CLS}>Caption</label>
                <input
                  id={`adm-f${idx}-cap`}
                  value={frame.caption}
                  onChange={(e) => updateFrame(idx, { caption: e.target.value })}
                  className={ADMIN_INPUT_CLS}
                />
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
