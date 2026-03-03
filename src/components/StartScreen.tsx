interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-full p-6 bg-paper notebook-lines paper-texture overflow-hidden">
      {/* Animated doodle decorations */}
      <div className="absolute top-8 left-8 text-5xl opacity-20 rotate-12 animate-float">✏️</div>
      <div className="absolute top-20 right-12 text-3xl opacity-15 -rotate-6 animate-float-delayed">📝</div>
      <div className="absolute bottom-16 left-16 text-4xl opacity-10 rotate-45 animate-float">✨</div>
      <div className="absolute bottom-32 right-20 text-3xl opacity-15 -rotate-12 animate-float-delayed">⭐</div>
      <div className="absolute top-1/3 left-1/4 text-2xl opacity-10 rotate-12 animate-float">🎯</div>
      <div className="absolute top-2/3 right-1/4 text-2xl opacity-10 -rotate-12 animate-float-delayed">🎨</div>
      
      <div className="text-center max-w-2xl relative z-10 animate-fade-in-up">
        {/* Hero section with title */}
        <div className="mb-10 mt-4">
          {/* Badge/ribbon effect */}
          <div className="inline-block mb-4 px-6 py-2 bg-highlight-yellow border-2 border-ink transform -rotate-2 shadow-[3px_3px_0px_0px_rgba(44,62,80,0.3)]">
            <span className="font-doodle text-lg text-ink" style={{ fontFamily: 'var(--font-doodle)' }}>
              Ice Breaker Game! 🎉
            </span>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-marker text-ink mb-3 transform -rotate-1 animate-title-bounce"
              style={{ fontFamily: 'var(--font-marker)', textShadow: '3px 3px 0px rgba(44,62,80,0.1)' }}>
            Soc Ops
          </h1>
          
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-1 w-16 bg-ink rounded transform -rotate-1"></div>
            <p className="text-3xl text-ink-light font-doodle transform rotate-1"
               style={{ fontFamily: 'var(--font-doodle)' }}>
              Social Bingo
            </p>
            <div className="h-1 w-16 bg-ink rounded transform rotate-1"></div>
          </div>
          
          {/* Scribble underline with animation */}
          <svg className="w-64 h-6 mx-auto animate-draw-line" viewBox="0 0 256 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M 8 12 Q 64 6, 128 12 T 248 12" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  fill="none" 
                  className="text-ink opacity-30"
                  strokeLinecap="round"
                  strokeLinejoin="round"/>
            <path d="M 8 16 Q 64 10, 128 16 T 248 16" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  fill="none" 
                  className="text-ink opacity-20"
                  strokeLinecap="round"/>
          </svg>
          
          {/* Tagline */}
          <p className="text-xl font-handwriting text-ink-light mt-4 transform -rotate-1"
             style={{ fontFamily: 'var(--font-handwriting)' }}>
            Meet new people, make connections, have fun!
          </p>
        </div>
        
        {/* Instructions cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="bg-paper-dark rounded p-5 relative transform hover:-rotate-1 transition-transform border-2 border-ink shadow-[3px_3px_0px_0px_rgba(44,62,80,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(44,62,80,0.3)]">
            <div className="absolute -top-3 -right-3 w-10 h-10 bg-highlighter rounded-full opacity-70 transform rotate-12 flex items-center justify-center font-marker text-ink text-sm">1</div>
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="font-doodle text-lg text-ink mb-2" style={{ fontFamily: 'var(--font-doodle)' }}>
              Find Matches
            </h3>
            <p className="text-sm font-handwriting text-ink-light" style={{ fontFamily: 'var(--font-handwriting)' }}>
              Ask around to find people who match the prompts
            </p>
          </div>
          
          <div className="bg-paper-dark rounded p-5 relative transform hover:rotate-1 transition-transform border-2 border-ink shadow-[3px_3px_0px_0px_rgba(44,62,80,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(44,62,80,0.3)]">
            <div className="absolute -top-3 -right-3 w-10 h-10 bg-highlight-pink rounded-full opacity-70 transform -rotate-12 flex items-center justify-center font-marker text-ink text-sm">2</div>
            <div className="text-4xl mb-3">✏️</div>
            <h3 className="font-doodle text-lg text-ink mb-2" style={{ fontFamily: 'var(--font-doodle)' }}>
              Mark Squares
            </h3>
            <p className="text-sm font-handwriting text-ink-light" style={{ fontFamily: 'var(--font-handwriting)' }}>
              Tap squares to mark them when you find a match
            </p>
          </div>
          
          <div className="bg-paper-dark rounded p-5 relative transform hover:-rotate-1 transition-transform border-2 border-ink shadow-[3px_3px_0px_0px_rgba(44,62,80,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(44,62,80,0.3)]">
            <div className="absolute -top-3 -right-3 w-10 h-10 bg-highlight-yellow rounded-full opacity-70 transform rotate-12 flex items-center justify-center font-marker text-ink text-sm">3</div>
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-doodle text-lg text-ink mb-2" style={{ fontFamily: 'var(--font-doodle)' }}>
              Get 5 in a Row!
            </h3>
            <p className="text-sm font-handwriting text-ink-light" style={{ fontFamily: 'var(--font-handwriting)' }}>
              Complete any line to win - horizontal, vertical, or diagonal
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="relative">
          {/* Arrow pointing to button */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 hidden md:block">
            <svg className="w-16 h-16 text-ink opacity-30 transform rotate-12" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
              <path d="M 8 32 Q 32 28, 48 32" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <path d="M 48 32 L 42 28 M 48 32 L 42 36" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
            <p className="font-handwriting text-sm text-ink-light mt-1 transform -rotate-6" style={{ fontFamily: 'var(--font-handwriting)' }}>
              Start here!
            </p>
          </div>
          
          <button
            onClick={onStart}
            className="group relative w-full md:w-auto md:px-16 bg-ink text-paper font-doodle py-6 px-10 text-3xl transform hover:-rotate-1 hover:scale-105 active:scale-95 transition-all border-3 border-ink shadow-[6px_6px_0px_0px_rgba(44,62,80,1)] hover:shadow-[8px_8px_0px_0px_rgba(44,62,80,1)] active:shadow-[4px_4px_0px_0px_rgba(44,62,80,1)] animate-pulse-gentle"
            style={{ fontFamily: 'var(--font-doodle)', borderRadius: '3px' }}
          >
            <span className="relative z-10">Let's Play! 🎮</span>
            <span className="absolute -top-3 -right-3 text-4xl transform rotate-12 group-hover:rotate-45 transition-transform">✨</span>
            <span className="absolute -bottom-2 -left-2 text-3xl transform -rotate-12 group-hover:-rotate-45 transition-transform">⭐</span>
          </button>
        </div>
        
        {/* Footer doodles */}
        <div className="mt-8 flex justify-center gap-4 opacity-40">
          <span className="text-lg transform rotate-3 animate-bounce-gentle">⭐</span>
          <span className="text-sm transform -rotate-6 animate-bounce-gentle-delayed">★</span>
          <span className="text-lg transform rotate-12 animate-bounce-gentle">✦</span>
          <span className="text-sm transform -rotate-3 animate-bounce-gentle-delayed">✨</span>
        </div>
      </div>
    </div>
  );
}
