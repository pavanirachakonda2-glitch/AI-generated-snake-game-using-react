import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6 relative overflow-hidden font-mono antialiased">
      
      {/* Glitch CRT overlays */}
      <div className="scanlines"></div>
      <div className="noise"></div>

      <header className="mt-8 mb-16 text-center z-10 relative screen-tear uppercase">
        <h1 className="text-7xl md:text-9xl font-bold glitch uppercase block" data-text="SYS.SNAKE">
          SYS.SNAKE
        </h1>
        <p className="mt-4 text-[#ff00ff] bg-black px-4 py-2 inline-block border-4 border-[#00ffff] tracking-widest text-2xl shadow-[8px_8px_0px_rgba(255,0,255,1)]">
          [INIT_SEQUENCE::OVERRIDE]
        </p>
      </header>

      <main className="flex w-full max-w-6xl flex-col xl:flex-row items-center xl:items-start justify-center gap-12 xl:gap-20 z-10 pb-20">
        
        {/* Game Area */}
        <section className="w-full max-w-[600px] flex justify-center order-2 xl:order-1">
          <SnakeGame />
        </section>

        {/* Console / Player */}
        <section className="w-full xl:w-80 flex flex-col items-center xl:items-start order-1 xl:order-2">
          <p className="text-[#00ffff] bg-black border-2 border-[#ff00ff] px-2 py-1 uppercase tracking-[0.3em] text-xl mb-6 mx-1 screen-tear shadow-[4px_4px_0px_rgba(0,255,255,1)]">
            [AUDIO_SUBSYSTEM]
          </p>
          <MusicPlayer />
        </section>

      </main>

    </div>
  );
}
