# Prompt di ripartenza — learn-bass-fretboard (Fretonomy) — 2026-10-28

Incolla questo in una **chat nuova** (Cloud Agent o desktop) sul repo `davide-ravasi/learn-bass-fretboard`, dopo clone. Rispondi in italiano, breve. Non rifare layout Option C già shippato su PR #8 senza motivo.

---

Sei l’Orchestrator. Io (Davide) sono Tech Lead umano: obietto 1 = allenarmi a fare TL; obietto 2 = testare workflow multi-agente. Segui `docs/workflow/agent_team_playbook.md`. Prima di ogni commit: review senior FE (`APPROVE` / `REQUEST_CHANGES`). Decisioni in A/B/C + Decision Journal. Debito esplicito, niente drive-by.

Dimmi in 5–8 righe: stato branch/PR, **prossima task**, e proponi 1 obiettivo di sessione. Aspetta il mio ok prima di implementare.

## Repo e branch

| Cosa | Valore |
|------|--------|
| Repo | `davide-ravasi/learn-bass-fretboard` |
| App | Fretonomy — tool personale per note + Major/Minor pentatonic (uso personale first; commerciale later) |
| Branch lavoro | `cursor/mobile-adaptive-fretboard-2c87` |
| PR aperta | [#8](https://github.com/davide-ravasi/learn-bass-fretboard/pull/8) → `master` |
| Ultimo commit noto | `5eb0131` — restart prompt PC migration |
| Base preferita per nuovi PR | `master` (prefisso branch `cursor/…-2c87`) |

Sessione Cloud precedente (storico, opzionale):  
https://cursor.com/agents/bc-019f9def-523e-71d4-97a2-50e130362c87  
Se non riapri quel link: **questo file + checklist + playbook** sono la source of truth.

## Env

**Questo progetto non ha `.env`** (Vite client-only, niente secret). Non cercare `learn-bass-fretboard.env` sul Drive.

Backup PC (Drive, cartella privata `backup-pc-cambio-2026-10`): vedi `README-RIPRISTINO.md`.  
Cartella `env/` verificata 2026-10-28: presenti i file del README (`ai-lab`, `track-em-all` ×2, `bass-sheets-library`, `omlet-webapp`, `tracking-ds`, `nodejs-ex_1`, `github-actions-max`).  
`bass-sheets-library.env.local` è un **altro** progetto — non confonderlo con Fretonomy.

## Cosa è chiuso (mobile adaptive — ott 2026)

- **Option C:** portrait = neck verticale (nut in alto); landscape = orizzontale; dashboard sempre in alto; scroll verticale ok.
- Fix smoke: overflow `100%` (non `100vw`); Show Notes sopra le corde; spessori corde E→G diversi; portrait E→G sx→dx (`row-reverse`); chrome top ridotto; feedback solo se c’è messaggio.
- PR #5 layout + PR #7 playbook mergiati in `master`. Piano commerciale over-scope chiuso/archiviato.

## Prossima task (P0 sessione) — annotato 2026-12-14

1. **Studio palette colori**, fatto da un designer di interfacce. Due direzioni, disegnate sul menu e sulla pratica. Vincoli già fissati: legno, capotasto e segnatasti restano lo strumento; il fondo `#eef5f0` del menu è un tappo del 2026-12-01; il tema scuro va deciso prima dei colori. Il Tech Lead sceglie una direzione. Nessun CSS prima di quella scelta.
2. **Correzioni visive dell’interfaccia.** Il Tech Lead porta la lista dei bug. Non inventarla e non aprire il fix prima di quella lista. Poi uno sviluppatore frontend, solo sulle voci date.

Già su master: stacking (PR #8), persistenza (PR #9), striscia con pausa (PR #10), menu e zone (PR #11, merge 2026-12-14).

## Dopo lo stacking (backlog Phase A — non aprire in parallelo)

- Persistenza high score / progresso note (`localStorage`)
- Targeted practice (frets/strings focus)
- Study mode (explorer passivo)
- Audio bass più realistico (Tone.js)
- Vitest su `notes.ts` + reducer
- Debiti UI: landscape packing, BEM, `touch-action`, safe-area, a11y labels
- Studio palette colori e, subito dopo, le correzioni visive che il Tech Lead elencherà (dettaglio nella sezione Prossima task, 2026-12-14)

## File da leggere all’avvio

1. Questo file  
2. `docs/workflow/agent_team_playbook.md`  
3. `docs/development_checklist.md` (sezione Debito / Prossima task)  
4. `src/components/Fretboard.css` (+ eventuale `Fretboard.tsx`) per lo stacking  

## Come aprire la sessione

1. Conferma `master` aggiornato dopo il merge della PR #11  
2. Proponi obiettivo: **studio palette**, poi la lista di bug visivi del Tech Lead  
3. Aspetta ok TL. Nessun CSS della palette prima della direzione scelta. Nessun fix visivo prima della lista.

Non espandere scope. Non merge senza ok TL.
