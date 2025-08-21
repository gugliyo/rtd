const StatsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Decorative blur elements */}
      <div 
        className="absolute w-[272px] h-[272px] rounded-full opacity-50 blur-decoration"
        style={{
          background: 'rgba(223, 30, 91, 0.50)',
          right: '-59px',
          top: '100px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Chart */}
          <div className="order-2 lg:order-1">
            <div 
              className="bg-white rounded-[17px] border border-gray-100 shadow-soft p-8 lg:p-12"
              style={{
                width: '100%',
                maxWidth: '509px',
                height: '465px',
              }}
            >
              {/* Stats Header */}
              <div className="mb-8">
                <div className="text-sm font-bold text-text-muted uppercase tracking-wide mb-8">
                  ASSET GENERATED
                </div>
                <div className="text-5xl lg:text-[52px] font-bold text-text-primary leading-tight tracking-tight">
                  128,7K
                </div>
              </div>

              {/* Chart Visualization */}
              <div className="relative h-64 mb-6">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/88765ef92d4bbb49014743cfc16a46bff9382333?width=897"
                  alt="Growth Chart"
                  className="w-full h-full object-contain"
                />

                {/* Chart Data Overlay */}
                <div className="absolute top-4 right-8 bg-white rounded-lg border border-gray-100 shadow-soft p-4">
                  <div className="text-sm font-normal text-text-muted mb-2">
                    29 July 00:00
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xl font-medium text-text-primary">
                      220,342.76
                    </div>
                    <div className="px-2 py-1 bg-brand-secondary/5 rounded text-xs font-medium text-brand-secondary">
                      +3.4%
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart Labels */}
              <div className="flex justify-between text-xs text-text-muted">
                <div className="space-y-6">
                  <div>$1000</div>
                  <div>$500</div>
                  <div>$200</div>
                  <div>$100</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2 text-center lg:text-right">
            <h2 className="font-serif text-4xl lg:text-5xl xl:text-[64px] font-extrabold leading-tight tracking-wide mb-12 lg:mb-16">
              <span className="text-text-primary">
                Your challenge is our mission.{' '}
              </span>
              <span className="text-brand-primary">
                Services with quality is our goal.
              </span>
            </h2>

            <button className="inline-flex items-center justify-center px-8 lg:px-12 py-4 lg:py-5 text-lg lg:text-[19px] font-bold text-white bg-gradient-button rounded-full border border-white shadow-button hover:shadow-lg transition-all duration-200 hover:scale-105">
              View Our Services →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
