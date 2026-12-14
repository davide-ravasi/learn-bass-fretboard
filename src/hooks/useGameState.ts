import { useRef, useState } from "react";
import { ALL_FRETS, getRandomNote, type FretRange } from "../data/notes";
import { recordAttempt, type Progress } from "../progress/model";
import { loadProgress, saveProgress } from "../progress/storage";
import { type Note, type GameState } from "../types";

export const useGameState = () => {
  const zoneRef = useRef<FretRange>(ALL_FRETS);
  const [zone, setZone] = useState<FretRange>(ALL_FRETS);
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [gameState, setGameState] = useState<GameState>({
    currentNote: null,
    score: 0,
    totalAttempts: 0,
    correctAttempts: 0,
    isPlaying: false,
    settings: {
      bpm: 120,
      autoAdvance: true,
      showVisualAids: true,
      difficulty: "medium",
    },
  });

  const startNewGame = (range: FretRange) => {
    zoneRef.current = range;
    setZone(range);
    setGameState((prevState) => ({
      ...prevState,
      currentNote: getRandomNote(range),
      score: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      isPlaying: true,
    }));
  };

  const endGame = () => {
    zoneRef.current = ALL_FRETS;
    setZone(ALL_FRETS);
    setGameState((prevState) => ({
      ...prevState,
      currentNote: null,
      score: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      isPlaying: false,
    }));
  };

  const checkAnswer = (note: Note) => {
    const isCorrect =
      note.name === gameState.currentNote?.name &&
      note.fret === gameState.currentNote?.fret &&
      note.string === gameState.currentNote?.string;

    const nextScore = isCorrect ? gameState.score + 10 : gameState.score;

    setGameState((prevState) => ({
      ...prevState,
      totalAttempts: prevState.totalAttempts + 1,
      correctAttempts: isCorrect
        ? prevState.correctAttempts + 1
        : prevState.correctAttempts,
      score: nextScore,
    }));

    if (gameState.currentNote) {
      const nextProgress = recordAttempt(
        progress,
        gameState.currentNote,
        isCorrect,
        nextScore,
      );
      setProgress(nextProgress);
      saveProgress(nextProgress);
    }

    return isCorrect;
  };

  const generateNewNote = () => {
    const range = zoneRef.current;
    setGameState((prevState) => ({
      ...prevState,
      currentNote: getRandomNote(range),
    }));
  };

  return {
    gameState,
    progress,
    zone,
    startNewGame,
    endGame,
    checkAnswer,
    generateNewNote,
  };
};
