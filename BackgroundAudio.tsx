import React, { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const BackgroundAudio: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Using a royalty-free ambient track URL (Simulated here with a placeholder or direct link if allowed. 
  // For this demo, we assume a valid MP3 url. Using a nature sound placeholder)
  const audioUrl = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=gentle-piano-acoustics-11582.mp3"; 

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.volume = 0.3; // Soft volume
        audioRef.current.play().catch(e => console.log("Interaction needed first"));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed top-6 right-6 z-50">
      <audio ref={audioRef} src={audioUrl} loop />
      <button 
        onClick={togglePlay}
        className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/80 hover:bg-white/20 transition-all"
        aria-label="Toggle Music"
      >
        {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
    </div>
  );
};

export default BackgroundAudio;