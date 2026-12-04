import { useEffect, useState } from 'react';
import { api } from '../data';
import { Bug, Close } from './Icons';
import { NoteArrows } from './NoteMarks';

/** Notizen-Modus wie bei den App-Symbolen auf dem iPhone: Knopf „Notizen“ lässt die Pfeile wackeln. Ziehen = verschieben, Tippen = bearbeiten, × = löschen, „Fertig“ beendet. Freie Stelle antippen = neue Notiz. */
interface Note {
  id: number;
  text: string;
  target: string;
  route: string;
  done: boolean;
  anchor: string | null;
  fx: number | null;
  fy: number | null;
}

/** Stelle, an der getippt wurde: neue Notiz mit Seite und Bereich. */
interface Pick {
  target: string;
  route: string;
  anchor?: string;
  fx?: number;
  fy?: number;
}

/** Bereich der Stelle: data-note, sonst aria-label/Überschrift/Zeile, Text gekürzt. */
function labelOf(el: Element): { label: string; key?: string; box?: DOMRect } {
  const named = el.closest<HTMLElement>('[data-note],[aria-label],section,li,button');
  const key = named?.dataset.note ?? named?.getAttribute('aria-label') ?? undefined;
  const raw = key ?? named?.textContent ?? '';
  return { label: raw.replace(/\s+/g, ' ').trim().slice(0, 80), key, box: named?.getBoundingClientRect() };
}

// Content-Type nur mit Inhalt: Fastify lehnt ein leeres JSON-Body (z. B. bei DELETE) mit 400 ab
const send = (method: string, path: string, body?: unknown) =>
  api(path, body === undefined ? { method } : { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

export function NoteMode() {
  const [live, setLive] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [pick, setPick] = useState<Pick | null>(null);
  const [edit, setEdit] = useState<{ note: Note; text: string } | null>(null);
  const [placing, setPlacing] = useState<number | null>(null); // Notiz, deren Pfeil gerade neu gesetzt wird
  const [text, setText] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'error' | 'saved'>('idle');

  const load = () =>
    api('/api/notes')
      .then((r) => (r.ok ? (r.json() as Promise<Note[]>) : []))
      .then(setNotes)
      .catch(() => undefined);

  useEffect(() => {
    load();
    window.addEventListener('notes:changed', load);
    return () => window.removeEventListener('notes:changed', load);
  }, []);

  const sheetOpen = !!pick || !!edit;

  // Im Modus: Klick auf eine freie Stelle = neue Notiz; Klicks auf Notiz-Elemente gehören den Notiz-Bausteinen
  useEffect(() => {
    if (!live || sheetOpen) return;
    document.body.classList.add('notes-on');
    const onClick = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (!el || el.closest('.note-ui')) return;
      e.preventDefault();
      e.stopPropagation();
      const { label, key, box } = labelOf(el);
      const inside = (v: number, size: number) => Math.min(1, Math.max(0, v / size));
      const pos = key && box && box.width > 0 && box.height > 0
        ? { anchor: key, fx: inside(e.clientX - box.left, box.width), fy: inside(e.clientY - box.top, box.height) }
        : {};
      if (placing !== null) {
        // Pfeil für bestehende Notiz setzen: nur auf ein benanntes Element
        if (!pos.anchor) return;
        const id = placing;
        setPlacing(null);
        void send('PATCH', `/api/notes/${id}`, pos).then(() => window.dispatchEvent(new Event('notes:changed')));
        return;
      }
      setPick({ target: label, route: location.hash, ...pos });
      setText('');
      setState('idle');
    };
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.body.classList.remove('notes-on');
    };
  }, [live, sheetOpen, placing]);

  const closeAll = () => {
    setPick(null);
    setEdit(null);
    setLive(false);
  };

  const save = async () => {
    if (!pick || !text.trim()) return;
    setState('busy');
    try {
      const r = await send('POST', '/api/notes', { ...pick, text });
      if (!r.ok) throw new Error(String(r.status));
      setState('saved');
      window.dispatchEvent(new Event('notes:changed'));
      setTimeout(() => setPick(null), 700);
    } catch {
      setState('error');
    }
  };

  const saveEdit = async () => {
    if (!edit || !edit.text.trim()) return;
    const r = await send('PATCH', `/api/notes/${edit.note.id}`, { text: edit.text });
    if (r.ok) {
      setEdit(null);
      window.dispatchEvent(new Event('notes:changed'));
    }
  };

  const remove = async (id: number) => {
    if (!window.confirm('Notiz wirklich löschen?')) return;
    const r = await send('DELETE', `/api/notes/${id}`);
    if (r.ok || r.status === 404) {
      setEdit(null);
      window.dispatchEvent(new Event('notes:changed'));
    }
  };

  const loose = notes.filter((n) => !n.anchor && !n.done);
  const arrows = notes.filter((n): n is Note & { anchor: string; fx: number; fy: number } => !!n.anchor && n.fx != null && n.fy != null && !n.done);

  return (
    <>
      <NoteArrows
        notes={arrows}
        live={live && !sheetOpen}
        onTap={(n) => setEdit({ note: notes.find((x) => x.id === n.id)!, text: n.text })}
        onDelete={(n) => void remove(n.id)}
        onMoved={() => window.dispatchEvent(new Event('notes:changed'))}
      />
      {live && !sheetOpen && loose.length > 0 && (
        <div className="note-ui note-loose">
          {loose.map((n) => (
            <button key={n.id} type="button" onClick={() => setEdit({ note: n, text: n.text })}>
              {n.id}. {n.text}
            </button>
          ))}
        </div>
      )}
      {live && !sheetOpen && (
        <button type="button" className="note-ui note-done" onClick={closeAll}>
          Fertig
        </button>
      )}
      {!live && !sheetOpen && (
        <button type="button" className="note-ui note-fab" onClick={() => setLive(true)} aria-label={notes.length ? `Notizen, ${notes.length} offen` : 'Notizen'} title="Notizen">
          <Bug size={22} />
          {notes.length > 0 && <span className="note-count">{notes.length}</span>}
        </button>
      )}
      {pick && (
        <div className="note-ui note-sheet" role="dialog" aria-label="Neue Notiz">
          <header>
            <b>Neue Notiz</b>
            <button type="button" onClick={() => setPick(null)} aria-label="Abbrechen">
              <Close size={18} />
            </button>
          </header>
          <p className="note-target">{pick.target || 'Allgemein'}</p>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={1000} placeholder="Was soll anders sein?" autoFocus />
          <div className="note-actions">
            <button type="button" className="note-save" disabled={!text.trim() || state === 'busy' || state === 'saved'} onClick={save}>
              {state === 'saved' ? 'Gespeichert' : state === 'busy' ? 'Speichere …' : 'Speichern'}
            </button>
            {state === 'error' && <small>Speichern fehlgeschlagen</small>}
          </div>
        </div>
      )}
      {edit && (
        <div className="note-ui note-sheet" role="dialog" aria-label="Notiz bearbeiten">
          <header>
            <b>Notiz {edit.note.id}</b>
            <button type="button" onClick={() => setEdit(null)} aria-label="Schließen">
              <Close size={18} />
            </button>
          </header>
          <p className="note-target">{edit.note.target || 'Allgemein'}</p>
          <textarea value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} rows={3} maxLength={1000} autoFocus />
          <div className="note-actions">
            <button type="button" className="note-save" disabled={!edit.text.trim()} onClick={saveEdit}>
              Speichern
            </button>
            <button type="button" className="note-del" onClick={() => void remove(edit.note.id)}>
              Löschen
            </button>
            {!edit.note.anchor && (
              <button
                type="button"
                className="note-del"
                onClick={() => {
                  setPlacing(edit.note.id);
                  setEdit(null);
                }}
              >
                Pfeil setzen
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
