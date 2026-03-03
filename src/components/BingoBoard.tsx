import type { BingoSquareData } from '../types';
import { BingoSquare } from './BingoSquare';

interface BingoBoardProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  onSquareClick: (squareId: number) => void;
}

export function BingoBoard({ board, winningSquareIds, onSquareClick }: BingoBoardProps) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Sketchy frame around board */}
      <div className="absolute -inset-3 border-2 border-ink rounded transform -rotate-1 opacity-30"></div>
      <div className="absolute -inset-2 border-2 border-ink rounded transform rotate-1 opacity-20"></div>
      
      {/* The actual board */}
      <div className="grid grid-cols-5 gap-1.5 w-full aspect-square bg-paper-dark p-2 border-2 border-ink relative z-10 shadow-[4px_4px_0px_0px_rgba(44,62,80,0.15)]" 
           style={{ borderRadius: '3px' }}>
        {board.map((square) => (
          <BingoSquare
            key={square.id}
            square={square}
            isWinning={winningSquareIds.has(square.id)}
            onClick={() => onSquareClick(square.id)}
          />
        ))}
      </div>
      
      {/* Corner doodles */}
      <div className="absolute -top-4 -left-4 text-ink opacity-20 text-sm transform -rotate-12">☆</div>
      <div className="absolute -top-4 -right-4 text-ink opacity-20 text-sm transform rotate-12">☆</div>
      <div className="absolute -bottom-4 -left-4 text-ink opacity-20 text-sm transform rotate-12">☆</div>
      <div className="absolute -bottom-4 -right-4 text-ink opacity-20 text-sm transform -rotate-12">☆</div>
    </div>
  );
}
