import type { Note } from "../types";

// Bass guitar string tunings (E, A, D, G)
const STRING_TUNINGS = ["E", "A", "D", "G"];

// Note frequencies for each string (open notes)
const OPEN_FREQUENCIES = [41.2, 55.0, 73.42, 98.0]; // E2, A2, D3, G3

// get note name for a given open note and fret
// case usage
// getNoteName('E', 0) // E
const getNoteName = (openNote: string, fret: number) => {
  const noteNames = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B",
  ];
  const openNoteIndex = noteNames.indexOf(openNote);
  const noteIndex = (openNoteIndex + fret) % 12;
  return noteNames[noteIndex];
};

// Generate all notes for a 4-string bass: open string (fret 0) through 12th fret (fret 12) → 13 positions × 4 strings = 52 notes
// case usage
// generateBassNotes() // [
//   { name: "E", string: 1, fret: 0, frequency: 41.2 },
//   { name: "F", string: 1, fret: 1, frequency: 43.65 },
//   { name: "F#", string: 1, fret: 2, frequency: 46.25 },
//   ...
// ]
export const generateBassNotes = (): Note[] => {
  const notes: Note[] = [];

  for (let string = 4; string >= 1; string--) {
    const openNote = STRING_TUNINGS[string - 1];
    const baseFreq = OPEN_FREQUENCIES[string - 1];

    for (let fret = 0; fret <= 12; fret++) {
      const noteName = getNoteName(openNote, fret);
      const frequency = baseFreq * Math.pow(2, fret / 12);

      notes.push({
        name: noteName,
        string,
        fret,
        frequency,
      });
    }
  }

  return notes;
};

// Export the complete notes array
export const BASS_NOTES = generateBassNotes();

export type FretRange = {
  min: number;
  max: number;
};

export const ALL_FRETS: FretRange = { min: 0, max: 12 };

export const isFretInRange = (fret: number, range: FretRange): boolean =>
  fret >= range.min && fret <= range.max;

export const getRandomNote = (range: FretRange = ALL_FRETS): Note => {
  const pool = BASS_NOTES.filter((note) => isFretInRange(note.fret, range));
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};
