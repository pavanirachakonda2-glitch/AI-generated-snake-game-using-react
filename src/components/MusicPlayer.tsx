import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "Synthwave Sunset",
    artist: "AI Gen Dummy",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Cyber City Grid",
    artist: "Dummy Trax",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Neon Overdrive",
    artist: "AI Algorithms",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIdx];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIdx]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIdx((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIdx((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    skipForward();
  };

  return (
    <div className="w-full max-w-sm p-6 bg-gray-900/80 backdrop-blur-md rounded-2xl border border-fuchsia-500/30 shadow-[0_0_30px_rgba(217,70,239,0.15)] flex flex-col gap-6">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleEnded}
      />
      
      {/* Track Info */}
      <div className="flex flex-col items-center text-center gap-2">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-fuchsia-600 to-cyan-500 shadow-[0_0_20px_rgba(217,70,239,0.5)] flex items-center justify-center p-1 mb-2 animate-[spin_10s_linear_infinite]" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}>
          <div className="w-full h-full bg-gray-950 rounded-full flex items-center justify-center">
            <Music className="w-8 h-8 text-fuchsia-400" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-white tracking-wide">{currentTrack.title}</h3>
        <p className="text-sm text-cyan-400">{currentTrack.artist}</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <button 
          onClick={skipBackward}
          className="text-gray-400 hover:text-cyan-400 transition-colors drop-shadow-[0_0_5px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
        >
          <SkipBack className="w-8 h-8" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white flex items-center justify-center shadow-[0_0_15px_rgba(217,70,239,0.6)] transition-all transform hover:scale-105"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
        </button>
        
        <button 
          onClick={skipForward}
          className="text-gray-400 hover:text-cyan-400 transition-colors drop-shadow-[0_0_5px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
        >
          <SkipForward className="w-8 h-8" />
        </button>
      </div>

      <div className="flex justify-center mt-2">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-gray-500 hover:text-fuchsia-400 transition-colors flex items-center gap-2 text-sm"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          {isMuted ? "Unmute" : "Mute"}
        </button>
      </div>
    </div>
  );
}
