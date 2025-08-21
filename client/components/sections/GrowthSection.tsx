import { BarChart3, Target, Users, Zap } from 'lucide-react';

const GrowthSection = () => {
  const features = [
    {
      id: 1,
      icon: BarChart3,
      title: "DATA-DRIVEN FUNNEL EXPERTS",
      description: "Every strategy is forged in real-time data and predictive analytics. We meticulously optimize every stage of your growth journey with insights, not assumptions."
    },
    {
      id: 2,
      icon: Target,
      title: "PRECISION TARGETING SYSTEMS",
      description: "Our advanced targeting algorithms identify and reach your highest-value customers with surgical precision, maximizing ROI across all acquisition channels."
    },
    {
      id: 3,
      icon: Users,
      title: "CUSTOMER LIFECYCLE OPTIMIZATION",
      description: "We engineer complete customer journeys from acquisition to advocacy, creating sustainable growth loops that compound your success over time."
    },
    {
      id: 4,
      icon: Zap,
      title: "RAPID EXPERIMENTATION FRAMEWORK",
      description: "Our systematic testing approach accelerates learning and growth, turning data into actionable insights that drive measurable results in weeks, not months."
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div 
        className="absolute w-[821px] h-[143px] rounded-full opacity-70 blur-decoration"
        style={{
          background: 'rgba(248, 150, 0, 0.70)',
          left: '351px',
          top: '200px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 lg:space-y-8 mb-16 lg:mb-20">
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-[64px] font-bold leading-tight text-text-primary capitalize">
            How we engineer growth
          </h2>
          <p className="text-xl lg:text-[22px] font-normal text-text-secondary leading-relaxed max-w-4xl mx-auto">
            In the relentless D2C landscape, true growth isn't about campaigns; it's about a different kind of partnership. This is how we ensure it.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.id}
                className="group relative p-8 lg:p-10 bg-brand-primary/8 hover:bg-brand-primary/12 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105"
                style={{
                  backgroundColor: 'rgba(223, 30, 91, 0.08)',
                  boxShadow: '0 4px 8.8px 0 rgba(223, 30, 91, 0.25)',
                }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-8 h-8 text-brand-primary">
                    <IconComponent className="w-full h-full stroke-2" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-text-primary text-center mb-6 leading-tight">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-base font-normal text-text-secondary leading-normal">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GrowthSection;
