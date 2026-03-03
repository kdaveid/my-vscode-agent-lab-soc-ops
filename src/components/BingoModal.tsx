interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-paper rounded p-8 max-w-sm w-full text-center relative border-3 border-ink shadow-[8px_8px_0px_0px_rgba(44,62,80,1)] animate-[bounce_0.5s_ease-out] transform rotate-1"
           style={{ borderRadius: '4px' }}>
        
        {/* Decorative highlights */}
        <div className="absolute -top-2 left-8 w-20 h-6 bg-highlighter opacity-60 transform -rotate-2 rounded"></div>
        <div className="absolute -top-3 right-12 w-16 h-8 bg-highlight-pink opacity-50 transform rotate-3 rounded"></div>
        
        {/* Celebration doodles */}
        <div className="absolute top-2 left-2 text-3xl opacity-30 transform -rotate-12">✨</div>
        <div className="absolute top-4 right-4 text-2xl opacity-30 transform rotate-12">⭐</div>
        <div className="absolute bottom-16 left-4 text-xl opacity-20 transform rotate-45">★</div>
        <div className="absolute bottom-12 right-6 text-2xl opacity-25 transform -rotate-45">✦</div>
        
        <div className="text-7xl mb-4 transform scale-110 inline-block animate-wiggle">🎉</div>
        
        {/* Hand-drawn title */}
        <h2 className="text-5xl font-marker text-bingo mb-3 transform -rotate-2 relative z-10"
            style={{ fontFamily: 'var(--font-marker)' }}>
          BINGO!
        </h2>
        
        {/* Underline scribble */}
        <svg className="w-32 h-3 mx-auto mb-4" viewBox="0 0 120 12" xmlns="http://www.w3.org/2000/svg">
          <path d="M 5 6 Q 30 3, 60 6 T 115 6" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                fill="none" 
                className="text-bingo"
                strokeLinecap="round"/>
        </svg>
        
        <p className="text-ink text-xl mb-8 font-handwriting relative z-10 transform rotate-1"
           style={{ fontFamily: 'var(--font-handwriting)' }}>
          You completed a line! Keep going! ✨
        </p>
        
        <button
          onClick={onDismiss}
          className="w-full bg-ink text-paper font-doodle py-4 px-6 text-xl transform hover:rotate-1 active:scale-95 transition-transform border-2 border-ink shadow-[4px_4px_0px_0px_rgba(44,62,80,1)] hover:shadow-[5px_5px_0px_0px_rgba(44,62,80,1)] active:shadow-[2px_2px_0px_0px_rgba(44,62,80,1)] relative z-10"
          style={{ fontFamily: 'var(--font-doodle)', borderRadius: '2px' }}
        >
          Keep Playing!
          <span className="ml-2">✏️</span>
        </button>
        
        {/* Bottom corner doodle */}
        <div className="absolute -bottom-2 -right-2 text-3xl transform rotate-12">🎊</div>
      </div>
    </div>
  );
}
