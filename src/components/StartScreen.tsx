interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-full p-6 bg-gradient-to-br from-light via-white to-light overflow-hidden">
      {/* Subtle gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{ 
        backgroundImage: 'linear-gradient(var(--color-gray) 1px, transparent 1px), linear-gradient(90deg, var(--color-gray) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>
      
      <div className="text-center max-w-4xl relative z-10 animate-fade-in-up">
        {/* Header section */}
        <div className="mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white rounded-full shadow-sm border border-secondary/20">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse-gentle"></div>
            <span className="text-sm font-medium text-gray uppercase tracking-wider" style={{ fontFamily: 'var(--font-primary)' }}>
              Interactive Icebreaker
            </span>
          </div>
          
          {/* Main title */}
          <h1 className="text-6xl md:text-7xl font-bold text-dark mb-4 tracking-tight"
              style={{ fontFamily: 'var(--font-primary)' }}>
            SOC OPS
          </h1>
          
          {/* Subtitle with accent line */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-secondary"></div>
            <p className="text-2xl md:text-3xl font-medium text-gray"
               style={{ fontFamily: 'var(--font-secondary)' }}>
              Social Bingo
            </p>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-secondary"></div>
          </div>
          
          <p className="text-base text-gray-light max-w-xl mx-auto" style={{ fontFamily: 'var(--font-primary)' }}>
            Connect with colleagues through an engaging game of social discovery
          </p>
        </div>
        
        {/* Instructions cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="relative bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray/10">
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-md">1</div>
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-3xl">🔍</span>
            </div>
            <h3 className="font-semibold text-xl text-dark mb-3" style={{ fontFamily: 'var(--font-primary)' }}>
              Find People
            </h3>
            <p className="text-sm text-gray leading-relaxed" style={{ fontFamily: 'var(--font-secondary)' }}>
              Match the prompts with people you meet
            </p>
          </div>
          
          <div className="relative bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray/10">
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-md">2</div>
            <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-3xl">✓</span>
            </div>
            <h3 className="font-semibold text-xl text-dark mb-3" style={{ fontFamily: 'var(--font-primary)' }}>
              Mark Squares
            </h3>
            <p className="text-sm text-gray leading-relaxed" style={{ fontFamily: 'var(--font-secondary)' }}>
              Tap squares when you find a match
            </p>
          </div>
          
          <div className="relative bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray/10">
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-md">3</div>
            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-3xl">🎯</span>
            </div>
            <h3 className="font-semibold text-xl text-dark mb-3" style={{ fontFamily: 'var(--font-primary)' }}>
              Get Bingo
            </h3>
            <p className="text-sm text-gray leading-relaxed" style={{ fontFamily: 'var(--font-secondary)' }}>
              Complete 5 in a row to win
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="relative">
          <button
            onClick={onStart}
            className="relative inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-12 rounded-xl text-lg transition-all hover:shadow-xl hover:scale-105 active:scale-100 shadow-lg"
            style={{ fontFamily: 'var(--font-primary)' }}
          >
            Start Playing
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          
          {/* Trust indicators */}
          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-gray-light">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No signup required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Quick & easy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
