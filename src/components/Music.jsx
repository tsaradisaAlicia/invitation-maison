
import { useState, useRef, useEffect } from "react";
import { Music, Pause, Play } from "lucide-react";
import "./Music.css";

function MusicPlayer({ shouldPlay = false }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (shouldPlay) {
      audioRef.current?.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [shouldPlay]);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Lecture impossible :", error);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/invitation.mp3"
        loop
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <button
        className={`music-button ${isPlaying ? "playing" : ""}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mettre en pause" : "Jouer la musique"}
      >
        {isPlaying ? (
          <Pause size={21} />
        ) : (
          <Music size={21} />
        )}
      </button>
    </>
  );
}

export default MusicPlayer;
