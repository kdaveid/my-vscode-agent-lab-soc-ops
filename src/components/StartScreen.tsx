interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-6 bg-paper notebook-lines paper-texture">
      {/* Doodle decorations */}
      <div className="absolute top-8 left-8 text-4xl opacity-20 rotate-12">✏️</div>
      <div className="absolute top-20 right-12 text-2xl opacity-15 -rotate-6">📝</div>
      <div className="absolute bottom-16 left-16 text-3xl opacity-10 rotate-45">✨</div>
      <div className="absolute bottom-32 right-20 text-2xl opacity-15 -rotate-12">⭐</div>
      
      <div className="text-center max-w-md relative z-10 notebook-margin">
        {/* Hand-drawn title */}
        <div className="mb-8 mt-4">
          <h1 className="text-6xl font-marker text-ink mb-2 transform -rotate-1"
              style={{ fontFamily: 'var(--font-marker)' }}>
            Soc Ops
          </h1>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-1 w-12 bg-ink rounded transform -rotate-1"></div>
            <p className="text-2xl text-ink-light font-doodle transform rotate-1"
               style={{ fontFamily: 'var(--font-doodle)' }}>
              Social Bingo
            </p>
            <div className="h-1 w-12 bg-ink rounded transform rotate-1"></div>
          </div>
          {/* Underline scribble */}
          <svg className="w-48 h-4 mx-auto" viewBox="0 0 200 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M 5 8 Q 50 4, 100 8 T 195 8" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  fill="none" 
                  className="text-ink opacity-30"
                  strokeLinecap="round"/>
          </svg>
        </div>
        
        {/* Instructions box with sketchy border */}
        <div className="bg-paper-dark rounded p-6 mb-8 relative transform -rotate-1 border-2 border-ink shadow-[4px_4px_0px_0px_rgba(44,62,80,0.2)]">
          <div className="absolute -top-3 -right-3 w-8 h-8 bg-highlighter rounded-full opacity-60 transform rotate-12"></div>
          <h2 className="font-doodle text-2xl text-ink mb-4 transform rotate-1"
              style={{ fontFamily: 'var(--font-doodle)' }}>
            How to play ✨
          </h2>
          <ul className="text-left text-ink text-lg space-y-3 font-handwriting"
              style={{ fontFamily: 'var(--font-handwriting)' }}>
            <li className="flex items-start gap-2">
              <span className="text-checkmark transform -rotate-12 text-xl">✓</span>
              <span>Find people who match the questions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-checkmark transform rotate-6 text-xl">✓</span>
              <span>Tap a square when you find a match</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-checkmark transform -rotate-3 text-xl">✓</span>
              <span>Get 5 in a row to win!</span>
            </li>
          </ul>
          {/* Corner doodle */}
          <div className="absolute -bottom-2 -left-2 text-2xl transform -rotate-12">→</div>
        </div>

        {/* Start button with hand-drawn style */}
        <button
          onClick={onStart}
          className="relative w-full bg-ink text-paper-dark font-doodle py-5 px-8 text-2xl transform hover:rotate-1 active:scale-95 transition-transform border-3 border-ink shadow-[5px_5px_0px_0px_rgba(44,62,80,1)] hover:shadow-[6px_6px_0px_0px_rgba(44,62,80,1)] active:shadow-[3px_3px_0px_0px_rgba(44,62,80,1)]"
          style={{ fontFamily: 'var(--font-doodle)', borderRadius: '2px' }}
        >
          Let's Play!
          <span className="absolute -top-2 -right-2 text-3xl transform rotate-12">✏️</span>
        </button>
        
        {/* Bottom doodle */}
        <div className="mt-6 flex justify-center gap-3 opacity-40">
          <span className="text-sm transform rotate-3">⭐</span>
          <span className="text-xs transform -rotate-6">★</span>
          <span className="text-sm transform rotate-12">✦</span>
        </div>
      </div>
    </div>
  );
}
