interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-full p-6 bg-gradient-to-br from-light via-white to-light overflow-hidden">
      {/* Geometric background shapes */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-secondary/10 rounded-2xl rotate-12 animate-float-gentle"></div>
      <div className="absolute top-40 left-20 w-24 h-24 bg-primary/10 rounded-full animate-scale-pulse"></div>
      <div className="absolute bottom-20 right-32 w-40 h-40 bg-accent/8 rounded-3xl -rotate-12 animate-float-gentle" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-32 left-16 w-20 h-20 bg-purple/10 rounded-xl rotate-45 animate-rotate-slow"></div>
      <div className="absolute top-1/2 right-20 w-16 h-16 bg-pink/10 rounded-full animate-scale-pulse" style={{ animationDelay: '0.5s' }}></div>
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ 
        backgroundImage: 'linear-gradient(var(--color-gray) 1px, transparent 1px), linear-gradient(90deg, var(--color-gray) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>
      
      <div className="text-center max-w-4xl relative z-10 animate-fade-in-up">
        {/* Header section */}
        <div className="mb-12">
          {/* Badge with geometric accent */}
          <div className="relative inline-flex items-center gap-2 mb-6 px-5 py-2.5 bg-white rounded-full shadow-sm border border-primary/20">
            <div className="absolute -top-1 -left-1 w-3 h-3 bg-accent rounded-sm rotate-45"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse-gentle"></div>
            <span className="text-sm font-medium text-gray uppercase tracking-wider" style={{ fontFamily: 'var(--font-primary)' }}>
              Interactive Icebreaker
            </span>
          </div>
          
          {/* Main title with geometric accent */}
          <div className="relative inline-block mb-4">
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-accent rounded-lg rotate-12 opacity-80"></div>
            <h1 className="text-6xl md:text-7xl font-bold text-dark tracking-tight relative"
                style={{ fontFamily: 'var(--font-primary)' }}>
              SOC OPS
            </h1>
          </div>
          
          {/* Subtitle with modern geometric lines */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex gap-1.5">
              <div className="w-8 h-0.5 bg-primary"></div>
              <div className="w-4 h-0.5 bg-secondary"></div>
            </div>
            <p className="text-2xl md:text-3xl font-medium text-gray"
               style={{ fontFamily: 'var(--font-secondary)' }}>
              Social Bingo
            </p>
            <div className="flex gap-1.5">
              <div className="w-4 h-0.5 bg-secondary"></div>
              <div className="w-8 h-0.5 bg-primary"></div>
            </div>
          </div>
          
          <p className="text-base text-gray-light max-w-xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-secondary)' }}>
            Connect with colleagues through an engaging game of social discovery
          </p>
        </div>
        
        {/* Instructions cards with geometric accents */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-primary/10 group hover:-translate-y-1">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md rotate-6 group-hover:rotate-12 transition-transform">1</div>
            <div className="absolute top-4 right-4 w-8 h-8 bg-primary/5 rounded-lg rotate-12"></div>
            <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mb-5 mx-auto">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="font-semibold text-xl text-dark mb-3" style={{ fontFamily: 'var(--font-primary)' }}>
              Find People
            </h3>
            <p className="text-sm text-gray leading-relaxed" style={{ fontFamily: 'var(--font-secondary)' }}>
              Match the prompts with people you meet
            </p>
          </div>
          
          <div className="relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-secondary/10 group hover:-translate-y-1">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md -rotate-6 group-hover:-rotate-12 transition-transform">2</div>
            <div className="absolute top-4 right-4 w-8 h-8 bg-secondary/5 rounded-lg -rotate-12"></div>
            <div className="w-16 h-16 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl flex items-center justify-center mb-5 mx-auto">
              <span className="text-4xl">✓</span>
            </div>
            <h3 className="font-semibold text-xl text-dark mb-3" style={{ fontFamily: 'var(--font-primary)' }}>
              Mark Squares
            </h3>
            <p className="text-sm text-gray leading-relaxed" style={{ fontFamily: 'var(--font-secondary)' }}>
              Tap squares when you find a match
            </p>
          </div>
          
          <div className="relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-accent/10 group hover:-translate-y-1">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md rotate-6 group-hover:rotate-12 transition-transform">3</div>
            <div className="absolute top-4 right-4 w-8 h-8 bg-accent/5 rounded-lg rotate-12"></div>
            <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl flex items-center justify-center mb-5 mx-auto">
              <span className="text-4xl">🎯</span>
            </div>
            <h3 className="font-semibold text-xl text-dark mb-3" style={{ fontFamily: 'var(--font-primary)' }}>
              Get Bingo
            </h3>
            <p className="text-sm text-gray leading-relaxed" style={{ fontFamily: 'var(--font-secondary)' }}>
              Complete 5 in a row to win
            </p>
          </div>
        </div>

        {/* Call to action with geometric accent */}
        <div className="relative">
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 h-12 bg-primary/5 rounded-2xl blur-lg"></div>
          <button
            onClick={onStart}
            className="relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-semibold py-4 px-12 rounded-2xl text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 shadow-md group"
            style={{ fontFamily: 'var(--font-primary)' }}
          >
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-accent rounded-md rotate-45 group-hover:rotate-90 transition-transform"></div>
            Start Playing
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          
          {/* Trust indicators */}
          <div className="mt-8 flex items-center justify-center gap-8 text-xs text-gray-light">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-success/10 rounded-md flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-success" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-secondary)' }}>No signup required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-success/10 rounded-md flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-success" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-secondary)' }}>Quick & easy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
