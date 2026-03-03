import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseClasses =
    'relative flex items-center justify-center p-2 text-center border-2 select-none min-h-[70px] text-sm leading-tight font-handwriting transition-all duration-200';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'bg-highlighter border-bingo text-ink shadow-[inset_0_0_10px_rgba(249,115,22,0.3)] transform rotate-1'
      : 'bg-highlight-yellow border-checkmark text-ink shadow-[inset_0_0_8px_rgba(37,99,235,0.2)]'
    : 'bg-paper border-pencil hover:bg-paper-dark active:bg-highlight-pink/30 hover:shadow-[2px_2px_0px_0px_rgba(44,62,80,0.2)]';

  const freeSpaceClasses = square.isFreeSpace 
    ? 'font-marker text-base bg-highlight-pink/40 border-ink transform -rotate-2' 
    : 'transform hover:-rotate-1';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={`${baseClasses} ${stateClasses} ${freeSpaceClasses}`}
      style={{ 
        fontFamily: square.isFreeSpace ? 'var(--font-marker)' : 'var(--font-handwriting)',
        borderRadius: '2px',
      }}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space' : square.text}
    >
      <span className="wrap-break-word hyphens-auto px-1">{square.text}</span>
      
      {/* Hand-drawn checkmark */}
      {square.isMarked && !square.isFreeSpace && (
        <svg 
          className="absolute -top-1 -right-1 w-8 h-8 text-checkmark animate-scribble-in"
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M4 12 L9 17 L20 6" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            style={{
              strokeDasharray: 100,
              strokeDashoffset: 0,
            }}
          />
        </svg>
      )}
      
      {/* Winning square gets extra stars */}
      {isWinning && square.isMarked && (
        <>
          <span className="absolute -top-2 -left-2 text-lg transform -rotate-12 opacity-60">✨</span>
          <span className="absolute -bottom-1 -right-1 text-sm transform rotate-12 opacity-60">⭐</span>
        </>
      )}
    </button>
  );
}
