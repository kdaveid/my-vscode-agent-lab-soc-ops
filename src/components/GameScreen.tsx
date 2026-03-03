import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  return (
    <div className="flex flex-col min-h-full bg-paper notebook-lines paper-texture notebook-margin">
      {/* Doodle decorations */}
      <div className="absolute top-4 right-8 text-2xl opacity-15 transform rotate-12">✨</div>
      <div className="absolute top-12 left-12 text-xl opacity-10 transform -rotate-6">⭐</div>
      
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-paper-dark border-b-2 border-ink border-dashed relative z-10">
        <button
          onClick={onReset}
          className="text-ink text-lg px-4 py-2 rounded transform -rotate-1 border-2 border-ink shadow-[2px_2px_0px_0px_rgba(44,62,80,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 font-doodle"
          style={{ fontFamily: 'var(--font-doodle)' }}
        >
          ← Back
        </button>
        <h1 className="font-marker text-2xl text-ink transform rotate-1"
            style={{ fontFamily: 'var(--font-marker)' }}>
          Soc Ops
        </h1>
        <div className="w-20"></div>
      </header>

      {/* Instructions */}
      <p className="text-center text-ink-light text-lg py-3 px-4 font-handwriting relative"
         style={{ fontFamily: 'var(--font-handwriting)' }}>
        <span className="inline-block transform -rotate-1">
          Tap a square when you find someone! ✏️
        </span>
      </p>

      {/* Bingo indicator */}
      {hasBingo && (
        <div className="bg-highlighter text-ink text-center py-4 font-marker text-xl border-y-2 border-ink relative overflow-hidden"
             style={{ fontFamily: 'var(--font-marker)' }}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 text-4xl transform rotate-12">★</div>
            <div className="absolute top-0 right-1/4 text-3xl transform -rotate-12">✨</div>
          </div>
          <span className="relative z-10 inline-block animate-wiggle">
            🎉 BINGO! You got a line! 🎉
          </span>
        </div>
      )}

      {/* Board */}
      <div className="flex-1 flex items-center justify-center p-4 relative">
        {/* Corner doodles */}
        <div className="absolute top-8 left-4 text-ink opacity-5 text-6xl transform -rotate-12">✦</div>
        <div className="absolute bottom-8 right-4 text-ink opacity-5 text-6xl transform rotate-12">✦</div>
        
        <BingoBoard
          board={board}
          winningSquareIds={winningSquareIds}
          onSquareClick={onSquareClick}
        />
      </div>
    </div>
  );
}
