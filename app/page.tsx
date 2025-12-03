"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "minuteur_time";
const MAX_TIME = 36000; // 10 heures en secondes

function formatTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((val) => val.toString().padStart(2, "0"))
    .join(":");
}

export default function Home() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Charger le temps depuis localStorage au montage
  useEffect(() => {
    const savedTime = localStorage.getItem(STORAGE_KEY);
    if (savedTime) {
      const parsedTime = parseInt(savedTime, 10);
      if (!isNaN(parsedTime) && parsedTime >= 0 && parsedTime <= MAX_TIME) {
        setTime(parsedTime);
      }
    }
    setIsLoaded(true);
  }, []);

  // Sauvegarder le temps dans localStorage à chaque changement
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, time.toString());
    }
  }, [time, isLoaded]);

  // Logique du timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && time < MAX_TIME) {
      interval = setInterval(() => {
        setTime((prevTime) => {
          const newTime = prevTime + 1;
          // Arrêt automatique à 10 heures
          if (newTime >= MAX_TIME) {
            setIsRunning(false);
            return MAX_TIME;
          }
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, time]);

  const handleStartPause = useCallback(() => {
    if (time >= MAX_TIME) return;
    setIsRunning((prev) => !prev);
  }, [time]);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setTime(0);
  }, []);

  // Éviter le flash de contenu pendant l'hydratation
  if (!isLoaded) {
    return (
      <div className="timer-container">
        <div className="timer-display">00:00:00</div>
      </div>
    );
  }

  return (
    <div className="timer-container">
      <div className="timer-display">{formatTime(time)}</div>

      <div className="timer-controls">
        <button
          className={`timer-button ${isRunning ? "pause" : "start"}`}
          onClick={handleStartPause}
          disabled={time >= MAX_TIME}
        >
          {isRunning ? "Pause" : "Démarrer"}
        </button>

        <button className="timer-button reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      {time >= MAX_TIME && (
        <p className="timer-limit-message">Limite de 10 heures atteinte !</p>
      )}
    </div>
  );
}
