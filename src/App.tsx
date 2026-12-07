import "./App.css";
import { Fretboard } from "./components/Fretboard";
import { ScoreDisplay } from "./components/ScoreDisplay";
import { InstallPrompt } from "./components/InstallPrompt";
import { ALL_FRETS, isFretInRange, type FretRange } from "./data/notes";
import type { Note } from "./types";
import { useGameState } from "./hooks/useGameState";
import { useState, useEffect, useRef } from "react";
import * as Tone from "tone";

const FIND_NOTE_EXERCISES: { label: string; range: FretRange }[] = [
  { label: "Tutto il manico", range: ALL_FRETS },
  { label: "Tasti 0–4", range: { min: 0, max: 4 } },
  { label: "Tasti 5–9", range: { min: 5, max: 9 } },
  { label: "Tasti 10–12", range: { min: 10, max: 12 } },
];

function App() {
  const [clickedNote, setClickedNote] = useState<Note>();
  const [areHiddenNotes, setAreHiddenNotes] = useState(true);
  const [synth] = useState(() =>
    new Tone.Synth({
      oscillator: { type: "sawtooth" },
      envelope: { attack: 0.1, decay: 0.2, sustain: 0.3, release: 0.8 },
    }).toDestination(),
  );

  const { gameState, progress, zone, startNewGame, endGame, checkAnswer, generateNewNote } =
    useGameState();
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const answerLock = useRef(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Detect iOS for PWA instructions
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);
  }, []);

  const playNote = async (note: Note) => {
    const noteFrequency = note.frequency;
    await Tone.start();
    synth.triggerAttackRelease(noteFrequency, "8n");
  };

  const handleNoteClick = async (note: Note) => {
    if (
      !gameState.isPlaying ||
      result ||
      answerLock.current ||
      !gameState.currentNote ||
      !isFretInRange(note.fret, zone)
    ) {
      return;
    }

    answerLock.current = true;
    setClickedNote(note);
    setResult(checkAnswer(note) ? "correct" : "incorrect");

    try {
      await playNote(note);
    } catch (error) {
      console.error("Error playing note:", error);
    }
  };

  const handleContinue = () => {
    answerLock.current = false;
    generateNewNote();
    setClickedNote(undefined);
    setResult(null);
  };

  const handleStart = (range: FretRange) => {
    answerLock.current = false;
    setClickedNote(undefined);
    setResult(null);
    startNewGame(range);
  };

  const handleEnd = () => {
    answerLock.current = false;
    setClickedNote(undefined);
    setResult(null);
    endGame();
  };

  const handleToggleNotes = () => {
    setAreHiddenNotes(!areHiddenNotes);
  };

  return (
    <>
      <InstallPrompt />
      <div className={gameState.isPlaying ? "app" : "app app--menu"}>
        {!gameState.isPlaying ? (
          <>
            {isIOS && (
              <div className="ios-install-hint">
                <p>
                  📱 <strong>Tip:</strong> Tap the Share button (□↑) then "Add
                  to Home Screen" to install this app!
                </p>
              </div>
            )}
            <section className="exercise-menu" aria-label="Esercizi">
              <div className="exercise-menu__record">
                <p className="exercise-menu__record-label">Record</p>
                <p className="exercise-menu__record-value">
                  {progress.highScore}
                </p>
              </div>
              <h1 className="exercise-menu__section">Trova la nota</h1>
              <ul className="exercise-menu__list">
                {FIND_NOTE_EXERCISES.map((exercise) => (
                  <li key={exercise.label}>
                    <button
                      type="button"
                      className="exercise-menu__item"
                      onClick={() => handleStart(exercise.range)}
                    >
                      {exercise.label}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          <div className="app-content">
            <div className="info-panel">
              <ScoreDisplay
                gameState={gameState}
                progress={progress}
                clickedNote={clickedNote}
                result={result}
                areHiddenNotes={areHiddenNotes}
                onToggleNotes={handleToggleNotes}
                onContinue={handleContinue}
              />
            </div>
            <div className="practice-stage">
              <button type="button" className="practice-end" onClick={handleEnd}>
                Fine
              </button>
              <Fretboard
                handleNoteClick={handleNoteClick}
                clickedNote={clickedNote}
                gameState={gameState}
                areHiddenNotes={areHiddenNotes}
                zone={zone}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
