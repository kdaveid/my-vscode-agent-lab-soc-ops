interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-full p-6 bg-memphis-white overflow-hidden">
      {/* Geometric Memphis background shapes */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-memphis-cyan rounded-full -translate-x-1/2 -translate-y-1/2 opacity-80"></div>
      <div className="absolute top-20 right-10 w-32 h-32 bg-memphis-pink rotate-45 opacity-90"></div>
      <div className="absolute bottom-10 left-20 w-40 h-40 border-8 border-memphis-yellow rounded-full opacity-70"></div>
      <div className="absolute top-1/2 right-0 w-60 h-60 bg-memphis-purple translate-x-1/3 opacity-40" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>
      <div className="absolute bottom-0 right-1/4 w-48 h-48 border-8 border-memphis-cyan rotate-12 opacity-60"></div>
      
      {/* Zigzag patterns */}
      <svg className="absolute top-1/4 left-10 w-24 h-24 opacity-70 animate-zigzag" viewBox="0 0 100 100">
        <path d="M 10 10 L 30 30 L 50 10 L 70 30 L 90 10" stroke="#FFD60A" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M 10 40 L 30 60 L 50 40 L 70 60 L 90 40" stroke="#FFD60A" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M 10 70 L 30 90 L 50 70 L 70 90 L 90 70" stroke="#FFD60A" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      
      {/* Squiggly line decorations */}
      <svg className="absolute bottom-1/3 right-10 w-32 h-32 opacity-60" viewBox="0 0 100 100">
        <path d="M 10 50 Q 30 10, 50 50 T 90 50" stroke="#FF006E" strokeWidth="6" fill="none" strokeLinecap="round"/>
      </svg>
      
      {/* Floating circles */}
      <div className="absolute top-1/3 left-1/3 w-12 h-12 bg-memphis-yellow rounded-full opacity-80 animate-memphis-bounce" style={{ '--rotate': '0deg' } as React.CSSProperties}></div>
      <div className="absolute bottom-1/4 right-1/3 w-8 h-8 bg-memphis-pink rounded-full opacity-90 animate-memphis-bounce" style={{ '--rotate': '0deg', animationDelay: '0.5s' } as React.CSSProperties}></div>
      
      {/* Small geometric accents */}
      <div className="absolute top-40 left-1/4 w-6 h-6 bg-memphis-black rotate-45 opacity-70"></div>
      <div className="absolute bottom-40 left-1/2 w-10 h-10 border-4 border-memphis-cyan rounded-full opacity-60"></div>
      <div className="absolute top-2/3 right-20 w-8 h-8 bg-memphis-purple rotate-12 opacity-70" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
      
      <div className="text-center max-w-3xl relative z-10 animate-fade-in-up">
        {/* Hero section with title */}
        <div className="mb-8 mt-4">
          {/* Badge with geometric background */}
          <div className="relative inline-block mb-6 px-8 py-3 bg-memphis-yellow transform rotate-3">
            <div className="absolute -top-2 -left-2 w-6 h-6 bg-memphis-pink"></div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-memphis-cyan rounded-full"></div>
            <span className="font-marker text-xl text-memphis-black relative z-10" style={{ fontFamily: 'var(--font-marker)' }}>
              ICE BREAKER! 🎉
            </span>
          </div>
          
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-memphis-cyan transform -rotate-2 opacity-40"></div>
            <div className="absolute -inset-3 bg-memphis-pink transform rotate-1 opacity-30"></div>
            <h1 className="relative text-8xl md:text-9xl font-marker text-memphis-black mb-4 transform -rotate-1"
                style={{ 
                  fontFamily: 'var(--font-marker)', 
                  textShadow: '6px 6px 0px #FFD60A, 8px 8px 0px #000000'
                }}>
              SOC OPS
            </h1>
          </div>
          
          {/* Geometric divider */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-memphis-pink rotate-45"></div>
            <div className="w-16 h-1 bg-memphis-black"></div>
            <p className="text-4xl text-memphis-black font-marker transform rotate-2"
               style={{ fontFamily: 'var(--font-marker)' }}>
              SOCIAL BINGO
            </p>
            <div className="w-16 h-1 bg-memphis-black"></div>
            <div className="w-12 h-12 border-4 border-memphis-cyan rounded-full"></div>
          </div>
          
          {/* Bold zigzag underline */}
          <svg className="w-80 h-8 mx-auto" viewBox="0 0 320 32" xmlns="http://www.w3.org/2000/svg">
            <path d="M 10 16 L 30 8 L 50 16 L 70 8 L 90 16 L 110 8 L 130 16 L 150 8 L 170 16 L 190 8 L 210 16 L 230 8 L 250 16 L 270 8 L 290 16 L 310 8" 
                  stroke="#8338EC" 
                  strokeWidth="5" 
                  fill="none" 
                  strokeLinecap="round"
                  strokeLinejoin="round"/>
          </svg>
        </div>
        
        {/* Instructions cards with bold Memphis style */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="relative bg-memphis-cyan p-6 transform hover:rotate-2 transition-transform border-4 border-memphis-black">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-memphis-pink flex items-center justify-center font-marker text-2xl text-memphis-white border-4 border-memphis-black rotate-12">1</div>
            <div className="absolute bottom-2 left-2 w-8 h-8 bg-memphis-yellow rotate-45 opacity-60"></div>
            <div className="text-5xl mb-3">🔍</div>
            <h3 className="font-marker text-2xl text-memphis-black mb-2" style={{ fontFamily: 'var(--font-marker)' }}>
              FIND PEOPLE
            </h3>
            <p className="text-base font-bold text-memphis-black" style={{ fontFamily: 'Arial, sans-serif' }}>
              Match the prompts with people you meet
            </p>
          </div>
          
          <div className="relative bg-memphis-yellow p-6 transform hover:-rotate-2 transition-transform border-4 border-memphis-black">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-memphis-purple flex items-center justify-center font-marker text-2xl text-memphis-white border-4 border-memphis-black -rotate-12">2</div>
            <div className="absolute top-2 left-2 w-6 h-6 bg-memphis-cyan rounded-full opacity-70"></div>
            <div className="text-5xl mb-3">✏️</div>
            <h3 className="font-marker text-2xl text-memphis-black mb-2" style={{ fontFamily: 'var(--font-marker)' }}>
              MARK BOXES
            </h3>
            <p className="text-base font-bold text-memphis-black" style={{ fontFamily: 'Arial, sans-serif' }}>
              Tap squares when you find a match
            </p>
          </div>
          
          <div className="relative bg-memphis-pink p-6 transform hover:rotate-2 transition-transform border-4 border-memphis-black">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-memphis-cyan flex items-center justify-center font-marker text-2xl text-memphis-black border-4 border-memphis-black rotate-12">3</div>
            <div className="absolute bottom-2 right-2 w-8 h-8 border-4 border-memphis-white rotate-12"></div>
            <div className="text-5xl mb-3">🎯</div>
            <h3 className="font-marker text-2xl text-memphis-white mb-2" style={{ fontFamily: 'var(--font-marker)' }}>
              GET BINGO!
            </h3>
            <p className="text-base font-bold text-memphis-white" style={{ fontFamily: 'Arial, sans-serif' }}>
              Complete 5 in a row to win
            </p>
          </div>
        </div>

        {/* Call to action with bold Memphis style */}
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-16 h-16 bg-memphis-yellow rotate-45 opacity-40 animate-spin-slow"></div>
          <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-memphis-cyan rounded-full opacity-50"></div>
          
          <button
            onClick={onStart}
            className="relative w-full md:w-auto md:px-20 bg-memphis-black text-memphis-yellow font-marker py-8 px-12 text-4xl transform hover:rotate-1 hover:scale-105 active:scale-95 transition-all border-6 border-memphis-black shadow-[12px_12px_0px_0px_#FF006E] hover:shadow-[16px_16px_0px_0px_#FF006E] active:shadow-[8px_8px_0px_0px_#FF006E]"
            style={{ fontFamily: 'var(--font-marker)' }}
          >
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-memphis-cyan rotate-45"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-memphis-pink rounded-full"></div>
            <span className="relative z-10">LET'S PLAY!</span>
          </button>
        </div>
        
        {/* Footer geometric decorations */}
        <div className="mt-10 flex justify-center gap-4">
          <div className="w-6 h-6 bg-memphis-pink rotate-45 animate-memphis-bounce" style={{ '--rotate': '0deg' } as React.CSSProperties}></div>
          <div className="w-6 h-6 border-3 border-memphis-cyan rounded-full animate-memphis-bounce" style={{ '--rotate': '0deg', animationDelay: '0.2s' } as React.CSSProperties}></div>
          <div className="w-6 h-6 bg-memphis-yellow animate-memphis-bounce" style={{ '--rotate': '0deg', animationDelay: '0.4s' } as React.CSSProperties}></div>
          <div className="w-6 h-6 bg-memphis-purple rotate-45 animate-memphis-bounce" style={{ '--rotate': '0deg', animationDelay: '0.6s' } as React.CSSProperties}></div>
        </div>
      </div>
    </div>
  );
}
