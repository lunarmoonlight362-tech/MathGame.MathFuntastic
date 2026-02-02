import React, { useEffect, useRef, useState } from 'react';
import { GameState } from '../types';

interface BackgroundMusicProps {
  gameState: GameState;
  isMuted: boolean;
}

// Using generic reliable placeholder music appropriate for the theme
const MUSIC_TRACKS: Record<string, { url: string; loop: boolean; volume: number }> = {
  [GameState.INTRO]: { 
    // Adventure / Orchestral
    url: 'https://assets.mixkit.co/music/preview/mixkit-medieval-fantasy-294.mp3', 
    loop: true, 
    volume: 0.5 
  },
  [GameState.PLAYING]: { 
    // Calm / Focus
    url: 'https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3', 
    loop: true, 
    volume: 0.3 
  },
  [GameState.LEVEL_COMPLETE]: { 
    // Triumphant Jingle
    url: 'https://assets.mixkit.co/music/preview/mixkit-game-level-completed-2059.mp3', 
    loop: false, 
    volume: 0.6 
  },
  [GameState.GAME_OVER]: { 
    // Sad / Game Over
    url: 'https://assets.mixkit.co/music/preview/mixkit-retro-arcade-game-over-363.mp3', 
    loop: false, 
    volume: 0.5 
  },
  [GameState.VICTORY]: { 
    // Grand Victory
    url: 'https://assets.mixkit.co/music/preview/mixkit-winning-chimes-2015.mp3', 
    loop: true, 
    volume: 0.6 
  },
};

export const BackgroundMusic: React.FC<BackgroundMusicProps> = ({ gameState, isMuted }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrackUrl, setCurrentTrackUrl] = useState<string | null>(null);

  // Initialize Audio Object
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Handle Play/Pause based on Mute state
  useEffect(() => {
    if (!audioRef.current) return;

    if (isMuted) {
      audioRef.current.pause();
    } else {
      // Try to resume if we have a track
      if (currentTrackUrl && audioRef.current.paused) {
        audioRef.current.play().catch(e => console.log("Autoplay prevented (waiting for interaction):", e));
      }
    }
  }, [isMuted]);

  // Handle Game State Changes (Track Switching)
  useEffect(() => {
    if (!audioRef.current) return;

    const trackConfig = MUSIC_TRACKS[gameState];
    if (!trackConfig) return;

    // If it's the same URL (e.g. Intro -> Intro), don't restart unless it's a non-looping jingle we want to replay
    if (trackConfig.url === currentTrackUrl && trackConfig.loop) {
        // Just ensure volume is correct
        audioRef.current.volume = isMuted ? 0 : trackConfig.volume;
        return;
    }

    const switchTrack = async () => {
        if (!audioRef.current) return;

        // 1. Pause current
        audioRef.current.pause();

        // 2. Setup new track
        audioRef.current.src = trackConfig.url;
        audioRef.current.loop = trackConfig.loop;
        audioRef.current.volume = isMuted ? 0 : trackConfig.volume;
        setCurrentTrackUrl(trackConfig.url);

        // 3. Play if not muted
        if (!isMuted) {
            try {
                await audioRef.current.play();
            } catch (error) {
                console.log("Playback failed (likely autoplay policy):", error);
            }
        }
    };

    switchTrack();

  }, [gameState, isMuted]); // Re-run if gamestate changes

  return null; // Logic-only component
};