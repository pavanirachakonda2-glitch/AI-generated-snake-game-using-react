import { useState, useEffect, useRef, useCallback } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    const onSnake = snake.some((s) => s.x === newFood.x && s.y === newFood.y);
    if (!onSnake) break;
  }
  return newFood;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const dirRef = useRef<Point>(INITIAL_DIRECTION);
  const processDirRef = useRef<Point>(INITIAL_DIRECTION);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFood(generateFood(INITIAL_SNAKE));
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    dirRef.current = INITIAL_DIRECTION;
    processDirRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setHasStarted(false);
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused || !hasStarted) return;

    setSnake((prev) => {
      const direction = dirRef.current;
      processDirRef.current = direction;
      const head = prev[0];
      const newHead = { x: head.x + direction.x, y: head.y + direction.y };

      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prev;
      }

      if (prev.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prev;
      }

      const newSnake = [newHead, ...prev];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => {
          const nextScore = s + 10;
          if (nextScore > highScore) setHighScore(nextScore);
          return nextScore;
        });
        setFood(generateFood(newSnake));
        setSpeed((s) => Math.max(50, s - 3));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, gameOver, isPaused, hasStarted, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (!hasStarted && !gameOver && e.key !== ' ') {
        setHasStarted(true);
      }

      const currentDir = processDirRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) dirRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) dirRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) dirRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) dirRef.current = { x: 1, y: 0 };
          break;
        case ' ':
          if (gameOver) {
            resetGame();
          } else if (hasStarted) {
            setIsPaused((p) => !p);
          } else {
            setHasStarted(true);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, gameOver]);

  useEffect(() => {
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, speed]);

  return (
    <div className="flex flex-col items-center max-w-full z-10 w-full uppercase font-mono">
      {/* Score Header */}
      <div className="w-full flex justify-between items-center mb-8">
        <div className="bg-black border-4 border-[#00ffff] px-4 py-2 shadow-[8px_8px_0px_rgba(255,0,255,1)] screen-tear">
          <p className="text-[#ff00ff] font-bold tracking-[0.2em] text-xl">::SCORE::</p>
          <p className="text-5xl font-black text-[#00ffff] glitch" data-text={String(score).padStart(5, '0')}>{String(score).padStart(5, '0')}</p>
        </div>

        <div className="bg-black border-4 border-[#ff00ff] px-4 py-2 shadow-[8px_8px_0px_rgba(0,255,255,1)] text-right screen-tear" style={{animationDelay: '1s'}}>
           <p className="text-[#00ffff] font-bold tracking-[0.2em] text-xl">::HIGH::</p>
           <p className="text-5xl font-black text-[#ff00ff] glitch" data-text={String(highScore).padStart(5, '0')}>{String(highScore).padStart(5, '0')}</p>
        </div>
      </div>

      {/* Game Board */}
      <div 
        ref={gameAreaRef}
        className="relative bg-black border-[6px] border-[#00ffff] p-1 shadow-[12px_12px_0px_rgba(255,0,255,1)]"
      >
        <div
          className="grid gap-[1px] bg-[#111]"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = !isHead && snake.some((s) => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            let cellClass = "w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 xl:w-6 xl:h-6 "; 

            if (isHead) {
              cellClass += " bg-[#00ffff] border-[1px] border-black scale-110 z-10 shadow-[2px_2px_0px_#ff00ff]";
            } else if (isBody) {
              cellClass += " bg-[#00aaaa] border-[1px] border-black";
            } else if (isFood) {
              cellClass += " bg-[#ff00ff] animate-[pulse_0.1s_linear_infinite]";
            } else {
              cellClass += " bg-black";
            }

            return <div key={i} className={cellClass} />;
          })}
        </div>

        {/* Overlays */}
        {!hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/95 border-4 border-[#ff00ff] flex flex-col items-center justify-center z-20 m-2 screen-tear">
            <h2 className="text-5xl text-[#00ffff] glitch uppercase font-black" data-text="SYS_READY">SYS_READY</h2>
            <p className="text-[#ff00ff] mt-6 uppercase text-2xl animate-pulse tracking-widest">/// AWAIT_INPUT </p>
          </div>
        )}

        {isPaused && hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/95 border-4 border-[#00ffff] flex flex-col items-center justify-center z-20 m-2">
             <h2 className="text-6xl text-[#ff00ff] glitch uppercase font-black" data-text="ERR_PAUSED">ERR_PAUSED</h2>
            <p className="text-[#00ffff] mt-6 text-2xl uppercase animate-pulse border-2 border-[#00ffff] px-4 py-2 bg-black">PRESS_SPACE</p>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/95 border-4 border-[#ff00ff] flex flex-col items-center justify-center z-20 m-2 screen-tear">
            <h2 className="text-6xl font-black text-[#ff00ff] glitch uppercase mb-4" data-text="FATAL_ERROR">
              FATAL_ERROR
            </h2>
            <div className="text-center bg-black border-2 border-[#00ffff] px-6 py-4 mt-2 shadow-[6px_6px_0px_#ff00ff]">
               <p className="text-[#ff00ff] uppercase tracking-widest text-xl mb-1">TERMINAL_SCORE</p>
               <p className="text-6xl font-black text-[#00ffff] glitch block mt-2" data-text={String(score).padStart(5, '0')}>{String(score).padStart(5, '0')}</p>
            </div>
            <button
              onClick={resetGame}
              className="mt-10 border-4 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black font-bold uppercase text-2xl px-6 py-3 transition-none tracking-widest"
            >
              REBOOT_SYS
            </button>
          </div>
        )}
      </div>

      <div className="mt-12 text-[#ff00ff] flex gap-4 text-lg border-2 border-[#ff00ff] p-4 bg-black screen-tear">
        <p>INPUT: <span className="text-[#00ffff] font-bold mx-1">W A S D</span> / <span className="text-[#00ffff] font-bold mx-1">ARROWS</span></p>
        <p>|</p>
        <p>HALT: <span className="text-[#00ffff] font-bold mx-1">SPACE</span></p>
      </div>

    </div>
  );
}
