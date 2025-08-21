import { useState } from 'react';

const HeroSection = () => {
  const [challenge, setChallenge] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Challenge submitted:', challenge);
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background with gradient */}
      <div 
        className="absolute inset-0 rounded-none lg:rounded-b-[70px] mx-0 lg:mx-[45px] mt-0 lg:mt-[47px]"
        style={{
          background: 'linear-gradient(180deg, #fff 0%, #df1e5b 245.86%)',
        }}
      />
      
      {/* Decorative blur elements */}
      <div 
        className="absolute w-[272px] h-[272px] rounded-full opacity-50 blur-decoration"
        style={{
          background: 'rgba(253, 184, 19, 0.5)',
          left: '-59px',
          top: '425px',
        }}
      />
      <div 
        className="absolute w-[272px] h-[272px] rounded-full opacity-32 blur-decoration"
        style={{
          background: 'rgba(223, 30, 91, 0.32)',
          right: '-59px',
          top: '200px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center min-h-screen py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Main Heading */}
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-[76px] font-semibold leading-tight tracking-wide">
              <span className="text-text-primary font-bold">
                Your Biggest D2C Growth Challenge.{' '}
              </span>
              <span className="text-brand-primary font-bold">
                Lay It On Us.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl lg:text-[24px] font-normal text-text-secondary leading-normal tracking-wide max-w-3xl mx-auto">
              No fluff. No pitches. Just a direct path to solutions engineered for real D2C growth.
            </p>

            {/* Challenge Form */}
            <div className="mt-12 lg:mt-16">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="relative max-w-4xl mx-auto">
                  <textarea
                    value={challenge}
                    onChange={(e) => setChallenge(e.target.value)}
                    placeholder="Type your single biggest D2C growth challenge here..."
                    className="w-full h-32 lg:h-40 px-8 lg:px-12 py-6 lg:py-8 text-lg lg:text-xl text-text-primary placeholder:text-text-primary/40 bg-white rounded-[40px] shadow-card border-0 resize-none focus:outline-none focus:ring-2 focus:ring-brand-primary/20 tracking-wide"
                    rows={4}
                  />
                </div>
                
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-8 lg:px-12 py-4 lg:py-5 text-lg lg:text-[19px] font-bold text-white bg-gradient-button rounded-full border border-white shadow-button hover:shadow-lg transition-all duration-200 hover:scale-105"
                >
                  Send Challenge
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
