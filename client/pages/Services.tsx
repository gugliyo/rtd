import { useState } from 'react';

const Services = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const totalSlides = 3;

  const testimonials = [
    {
      name: "Hannah Schmitt",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      quote: "Working with Right To Digital transformed our entire approach to D2C marketing. Their data-driven strategies and creative excellence delivered results that exceeded our expectations. Our ROAS improved by 340% within just 90 days."
    },
    {
      name: "John Doe",
      image: "https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      quote: "Exceptional results and professional service. Their data-driven approach transformed our marketing strategy and delivered measurable ROI improvements across all channels."
    },
    {
      name: "Sarah Wilson",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      quote: "Outstanding creativity and strategic thinking. They helped us optimize our entire funnel and achieve sustainable growth that exceeded our expectations."
    }
  ];

  const openContactModal = () => {
    setIsContactModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
    document.body.style.overflow = '';
  };

  const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      company: formData.get('company')
    };

    if (!data.name || !data.email || !data.company) {
      alert('Please fill in all required fields');
      return;
    }

    console.log('Form submitted:', data);
    alert('Thank you! We\'ll be in touch soon.');
    
    event.currentTarget.reset();
    closeContactModal();
  };

  const nextTestimonial = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevTestimonial = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (slideIndex: number) => {
    if (slideIndex >= 0 && slideIndex < totalSlides) {
      setCurrentSlide(slideIndex);
    }
  };

  // Auto-advance carousel
  useState(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  });

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="min-h-screen bg-background relative overflow-hidden">
        <div className="mx-4 md:mx-8 bg-gradient-hero rounded-b-[3rem] min-h-screen relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-b-[3rem]"></div>
          
          <div className="relative z-10 container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <div>
                <h1 className="font-garamond font-semibold text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight">
                  <span className="text-white">Your D2C </span>
                  <span className="text-accent">Growth Funnel</span>
                  <span className="text-white">, Optimized.</span>
                </h1>
                <p className="font-opensans text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                  True D2C growth demands a seamless journey from first touch to loyal customer. We engineer every stage of your funnel, optimizing for performance, profitability, and lasting relationships.
                </p>
              </div>

              <div className="max-w-2xl mx-auto">
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-soft">
                  <div className="mb-6">
                    <div className="text-sm text-muted-foreground mb-2">Supply and demand</div>
                    <div className="text-2xl font-garamond font-bold text-foreground">+3.2%</div>
                  </div>
                  <div className="relative h-32 overflow-hidden rounded-2xl">
                    <svg className="w-full h-full" viewBox="0 0 600 150">
                      <defs>
                        <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="hsl(340 75% 55%)" stopOpacity="0.8"></stop>
                          <stop offset="100%" stopColor="hsl(340 75% 55%)" stopOpacity="0.1"></stop>
                        </linearGradient>
                        <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="hsl(35 95% 60%)" stopOpacity="0.8"></stop>
                          <stop offset="100%" stopColor="hsl(35 95% 60%)" stopOpacity="0.1"></stop>
                        </linearGradient>
                        <linearGradient id="waveGradient3" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="hsl(25 90% 65%)" stopOpacity="0.8"></stop>
                          <stop offset="100%" stopColor="hsl(25 90% 65%)" stopOpacity="0.1"></stop>
                        </linearGradient>
                      </defs>
                      <path className="wave-animation" d="M0 90 Q150 60 300 75 T600 68 L600 150 L0 150 Z" fill="url(#waveGradient1)"></path>
                      <path className="wave-animation" style={{animationDelay: '0.5s'}} d="M0 105 Q150 75 300 90 T600 83 L600 150 L0 150 Z" fill="url(#waveGradient2)"></path>
                      <path className="wave-animation" style={{animationDelay: '1s'}} d="M0 120 Q150 90 300 105 T600 98 L600 150 L0 150 Z" fill="url(#waveGradient3)"></path>
                      <path className="wave-stroke" d="M0 90 Q150 60 300 75 T600 68" stroke="hsl(340 75% 55%)" strokeWidth="3" fill="none"></path>
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <button className="btn-cta" onClick={openContactModal}>Start Your Growth Journey</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="font-garamond font-bold text-3xl md:text-5xl text-foreground mb-6">
              What Our Engineered For <span className="text-primary">Performance</span><br/>
              Built For <span className="text-primary">Sustainable Growth</span>
            </h2>
            <p className="font-opensans text-lg text-muted-foreground mb-16 max-w-3xl mx-auto">
              Our full-funnel marketing approach addresses every stage of your customer journey, from awareness to advocacy, ensuring consistent growth and profitability.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <div className="w-8 h-8 bg-primary rounded-lg"></div>
                </div>
                <h3 className="font-garamond font-bold text-2xl text-foreground mb-4">Data Driven Strategy</h3>
                <p className="font-opensans text-muted-foreground leading-relaxed">
                  We analyze your customer data to identify opportunities and optimize every touchpoint in your marketing mix.
                </p>
              </div>
              <div className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <div className="w-8 h-8 bg-primary rounded-lg"></div>
                </div>
                <h3 className="font-garamond font-bold text-2xl text-foreground mb-4">Performance Optimization</h3>
                <p className="font-opensans text-muted-foreground leading-relaxed">
                  We continuously optimize campaigns for maximum ROI and sustainable growth across all channels.
                </p>
              </div>
              <div className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <div className="w-8 h-8 bg-primary rounded-lg"></div>
                </div>
                <h3 className="font-garamond font-bold text-2xl text-foreground mb-4">Growth Engineering</h3>
                <p className="font-opensans text-muted-foreground leading-relaxed">
                  We engineer scalable growth systems that adapt and evolve with your business needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="font-opensans text-sm text-muted-foreground uppercase tracking-wider mb-4">Our Process</p>
              <h2 className="font-garamond font-bold text-3xl md:text-5xl text-foreground mb-6">
                Your Complete <span className="text-primary">Growth Funnel</span>
              </h2>
              <p className="font-opensans text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover how we build your predictable growth engine through our comprehensive, data-driven approach.
              </p>
            </div>

            {/* Step 1: META & GOOGLE ADS */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">1</div>
                    <div>
                      <h3 className="font-garamond font-bold text-2xl md:text-3xl text-foreground">META & GOOGLE ADS</h3>
                      <p className="font-opensans text-primary font-semibold text-lg">Precise Acquisition</p>
                    </div>
                  </div>
                  <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">Acquisition</div>
                </div>
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className="space-y-6">
                    <div className="bg-primary/10 border-l-4 border-primary rounded-r-2xl p-6">
                      <p className="font-opensans text-foreground font-medium text-lg leading-relaxed">
                        Are your ad spends skyrocketing without clear ROI, limiting your reach to the right audience?
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p className="font-opensans text-muted-foreground leading-relaxed">
                        Our data-driven advertising approach optimizes your Meta and Google campaigns for maximum performance. We focus on precision targeting, creative optimization, and continuous improvement to deliver sustainable growth.
                      </p>
                    </div>
                    <div className="bg-accent/10 rounded-2xl p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 border-2 border-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        </div>
                        <p className="font-opensans text-foreground text-sm leading-relaxed">
                          Strategic campaign management with real-time optimization for better performance.
                        </p>
                      </div>
                    </div>
                    <button className="btn-gradient" onClick={openContactModal}>
                      <span className="relative z-10">Discuss Ad Strategy</span>
                    </button>
                  </div>
                  <div className="relative">
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-muted/20">
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="font-garamond font-bold text-xl text-foreground">Market Growth</h4>
                        <span className="text-3xl font-bold text-foreground">62</span>
                      </div>
                      <div className="relative h-40 mb-6">
                        <svg className="w-full h-full" viewBox="0 0 320 120">
                          <defs>
                            <pattern id="grid" width="40" height="20" patternUnits="userSpaceOnUse">
                              <path d="M 40 0 L 0 0 0 20" fill="none" stroke="hsl(var(--muted))" strokeWidth="0.5" opacity="0.3"></path>
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#grid)"></rect>
                          <path className="chart-line" d="M10 90 Q60 70 120 60 Q180 50 240 45 Q280 40 310 35" stroke="hsl(340 75% 55%)" strokeWidth="3" fill="none"></path>
                          <path className="chart-line" style={{animationDelay: '0.5s'}} d="M10 100 Q60 85 120 75 Q180 65 240 60 Q280 55 310 50" stroke="hsl(35 95% 60%)" strokeWidth="3" fill="none"></path>
                          <circle className="chart-dot" cx="310" cy="35" r="4" fill="hsl(340 75% 55%)"></circle>
                          <circle className="chart-dot" style={{animationDelay: '0.3s'}} cx="310" cy="50" r="4" fill="hsl(35 95% 60%)"></circle>
                        </svg>
                      </div>
                      <div className="flex gap-3">
                        <span className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-full">DESIGN</span>
                        <span className="px-4 py-2 bg-accent text-white text-sm font-semibold rounded-full">AD</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: FIRST PARTY-DATA */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft relative overflow-hidden mt-8">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/10 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">2</div>
                    <div>
                      <h3 className="font-garamond font-bold text-2xl md:text-3xl text-foreground">FIRST PARTY-DATA</h3>
                      <p className="font-opensans text-primary font-semibold text-lg">Data Intelligence</p>
                    </div>
                  </div>
                  <div className="bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold">Analytics</div>
                </div>
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className="relative">
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-muted/20">
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="font-garamond font-bold text-xl text-foreground">Data Insights</h4>
                        <span className="text-3xl font-bold text-foreground">89%</span>
                      </div>
                      <div className="relative h-40 mb-6">
                        <svg className="w-full h-full" viewBox="0 0 320 120">
                          <rect width="100%" height="100%" fill="url(#grid)"></rect>
                          <path className="chart-line" d="M10 90 Q60 70 120 60 Q180 50 240 45 Q280 40 310 35" stroke="hsl(340 75% 55%)" strokeWidth="3" fill="none"></path>
                          <path className="chart-line" style={{animationDelay: '0.5s'}} d="M10 100 Q60 85 120 75 Q180 65 240 60 Q280 55 310 50" stroke="hsl(35 95% 60%)" strokeWidth="3" fill="none"></path>
                        </svg>
                      </div>
                      <div className="flex gap-3">
                        <span className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-full">DATA</span>
                        <span className="px-4 py-2 bg-accent text-white text-sm font-semibold rounded-full">INSIGHTS</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="bg-primary/10 border-l-4 border-primary rounded-r-2xl p-6">
                      <p className="font-opensans text-foreground font-medium text-lg leading-relaxed">
                        Are you missing valuable customer insights that could transform your marketing strategy?
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p className="font-opensans text-muted-foreground leading-relaxed">
                        We help you harness the power of first-party data to create personalized experiences, improve customer lifetime value, and make data-driven decisions that drive growth.
                      </p>
                    </div>
                    <button className="btn-gradient" onClick={openContactModal}>
                      <span className="relative z-10">Discuss Data Strategy</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: HIGH PERFORMING CREATIVES */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft relative overflow-hidden mt-8">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">3</div>
                    <div>
                      <h3 className="font-garamond font-bold text-2xl md:text-3xl text-foreground">HIGH PERFORMING CREATIVES</h3>
                      <p className="font-opensans text-primary font-semibold text-lg">Creative Excellence</p>
                    </div>
                  </div>
                  <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">Creative</div>
                </div>
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className="space-y-6">
                    <div className="bg-primary/10 border-l-4 border-primary rounded-r-2xl p-6">
                      <p className="font-opensans text-foreground font-medium text-lg leading-relaxed">
                        Are your creatives failing to capture attention and drive conversions?
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p className="font-opensans text-muted-foreground leading-relaxed">
                        Our creative team develops high-converting ad creatives that resonate with your target audience and drive meaningful engagement across all platforms.
                      </p>
                    </div>
                    <button className="btn-gradient" onClick={openContactModal}>
                      <span className="relative z-10">Discuss Creative Strategy</span>
                    </button>
                  </div>
                  <div className="relative">
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-muted/20">
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="font-garamond font-bold text-xl text-foreground">Creative Performance</h4>
                        <span className="text-3xl font-bold text-foreground">94%</span>
                      </div>
                      <div className="relative h-40 mb-6">
                        <svg className="w-full h-full" viewBox="0 0 320 120">
                          <rect width="100%" height="100%" fill="url(#grid)"></rect>
                          <path className="chart-line" d="M10 90 Q60 70 120 60 Q180 50 240 45 Q280 40 310 35" stroke="hsl(340 75% 55%)" strokeWidth="3" fill="none"></path>
                          <path className="chart-line" style={{animationDelay: '0.5s'}} d="M10 100 Q60 85 120 75 Q180 65 240 60 Q280 55 310 50" stroke="hsl(35 95% 60%)" strokeWidth="3" fill="none"></path>
                        </svg>
                      </div>
                      <div className="flex gap-3">
                        <span className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-full">CREATIVE</span>
                        <span className="px-4 py-2 bg-accent text-white text-sm font-semibold rounded-full">PERFORMANCE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4: CONVERSION RATE OPTIMIZATION */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft relative overflow-hidden mt-8">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/10 rounded-3xl"></div>
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">4</div>
                    <div>
                      <h3 className="font-garamond font-bold text-2xl md:text-3xl text-foreground">CONVERSION RATE OPTIMIZATION</h3>
                      <p className="font-opensans text-primary font-semibold text-lg">Performance Optimization</p>
                    </div>
                  </div>
                  <div className="bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold">Optimization</div>
                </div>
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className="relative">
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-muted/20">
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="font-garamond font-bold text-xl text-foreground">Conversion Rate</h4>
                        <span className="text-3xl font-bold text-foreground">76%</span>
                      </div>
                      <div className="relative h-40 mb-6">
                        <svg className="w-full h-full" viewBox="0 0 320 120">
                          <rect width="100%" height="100%" fill="url(#grid)"></rect>
                          <path className="chart-line" d="M10 90 Q60 70 120 60 Q180 50 240 45 Q280 40 310 35" stroke="hsl(340 75% 55%)" strokeWidth="3" fill="none"></path>
                          <path className="chart-line" style={{animationDelay: '0.5s'}} d="M10 100 Q60 85 120 75 Q180 65 240 60 Q280 55 310 50" stroke="hsl(35 95% 60%)" strokeWidth="3" fill="none"></path>
                        </svg>
                      </div>
                      <div className="flex gap-3">
                        <span className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-full">CRO</span>
                        <span className="px-4 py-2 bg-accent text-white text-sm font-semibold rounded-full">OPTIMIZATION</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="bg-primary/10 border-l-4 border-primary rounded-r-2xl p-6">
                      <p className="font-opensans text-foreground font-medium text-lg leading-relaxed">
                        Are visitors leaving your site without converting, despite high traffic volumes?
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p className="font-opensans text-muted-foreground leading-relaxed">
                        We optimize every element of your conversion funnel through systematic testing, user experience improvements, and data-driven insights to maximize your conversion rates.
                      </p>
                    </div>
                    <button className="btn-gradient" onClick={openContactModal}>
                      <span className="relative z-10">Discuss CRO Strategy</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="carousel-container">
              <div className="flex items-center justify-between mb-12">
                <button 
                  className="carousel-btn carousel-prev hidden md:flex" 
                  onClick={prevTestimonial}
                  disabled={currentSlide === 0}
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m12 19-7-7 7-7"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5"></path>
                  </svg>
                  <span className="sr-only">Previous slide</span>
                </button>
                <h2 className="font-garamond font-bold text-3xl md:text-4xl text-foreground text-center">What Our Clients Say About Us</h2>
                <button 
                  className="carousel-btn carousel-next hidden md:flex" 
                  onClick={nextTestimonial}
                  disabled={currentSlide === totalSlides - 1}
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m12 5 7 7-7 7"></path>
                  </svg>
                  <span className="sr-only">Next slide</span>
                </button>
              </div>
              <div className="overflow-hidden">
                <div className="carousel-track" style={{transform: `translate3d(-${currentSlide * 100}%, 0px, 0px)`}}>
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="carousel-slide">
                      <div className="flex flex-col lg:flex-row items-center gap-8 px-8">
                        <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
                          <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 text-center lg:text-left">
                          <h3 className="font-garamond font-bold text-2xl text-foreground mb-4">{testimonial.name}</h3>
                          <p className="font-opensans text-muted-foreground text-lg leading-relaxed">
                            {testimonial.quote}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center gap-2 mt-8">
                {[...Array(totalSlides)].map((_, index) => (
                  <button 
                    key={index}
                    className={`carousel-indicator ${currentSlide === index ? 'active' : ''}`} 
                    onClick={() => goToSlide(index)}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <p className="font-opensans text-sm text-muted-foreground uppercase tracking-wider mb-4">Client Success</p>
            <h2 className="font-garamond font-bold text-3xl md:text-5xl text-foreground mb-6">
              Real <span className="text-primary">Results</span>, For D2C Brands
            </h2>
            <p className="font-opensans text-lg text-muted-foreground mb-16 max-w-2xl mx-auto">
              Our clients experience significant growth across their entire funnel.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-3xl p-8 shadow-soft hover:shadow-lg transition-all duration-300">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-garamond font-bold text-primary mb-2">2.5x</div>
                  <div className="font-opensans font-bold text-foreground text-lg mb-4">ROAS IMPROVEMENT</div>
                  <p className="font-opensans text-muted-foreground text-sm">For acquisition campaigns across Meta and Google Ads</p>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-8 shadow-soft hover:shadow-lg transition-all duration-300">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-garamond font-bold text-accent mb-2">+45%</div>
                  <div className="font-opensans font-bold text-foreground text-lg mb-4">CONVERSION RATE</div>
                  <p className="font-opensans text-muted-foreground text-sm">Average improvement in website conversion rates</p>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-8 shadow-soft hover:shadow-lg transition-all duration-300">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-garamond font-bold text-primary mb-2">-20%</div>
                  <div className="font-opensans font-bold text-foreground text-lg mb-4">CAC REDUCTION</div>
                  <p className="font-opensans text-muted-foreground text-sm">Lower customer acquisition costs through optimization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute top-10 left-10 w-8 h-8 bg-accent rounded transform rotate-45"></div>
                  <div className="absolute top-20 right-16 w-6 h-6 bg-primary rounded-full"></div>
                  <div className="absolute bottom-20 left-20 w-4 h-4 bg-accent/60 rounded"></div>
                  <div className="absolute bottom-10 right-10 w-10 h-10 bg-primary/20 rounded transform rotate-12"></div>
                  <div className="relative">
                    <div className="w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center transform rotate-12">
                      <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center">
                        <div className="w-12 h-12 bg-accent rounded-full"></div>
                      </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl transform -rotate-12"></div>
                  </div>
                </div>
              </div>
              <div className="text-center lg:text-left">
                <h2 className="font-garamond font-bold text-3xl md:text-5xl text-foreground mb-6">
                  Ready to <span className="text-primary">Optimize</span> your Entire Funnel?
                </h2>
                <p className="font-opensans text-lg text-muted-foreground mb-8">
                  Let's engineer your predictable D2C growth engine together.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button className="btn-gradient" onClick={openContactModal}>
                    <span className="relative z-10">Schedule Call</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="modal-overlay flex items-center justify-center w-full h-full" onClick={closeContactModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Get in Touch</h3>
                <button className="modal-close" onClick={closeContactModal}>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                          d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                Fill out the form below and we'll get back to you soon.
              </p>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input type="text" name="name" placeholder="Your Name *" className="form-input" required />
                <input type="tel" name="phone" placeholder="Phone Number" className="form-input" />
                <input type="email" name="email" placeholder="Email Address *" className="form-input" required />
                <input type="text" name="company" placeholder="Company Name *" className="form-input" required />
                <div className="flex gap-3 pt-4">
                  <button type="submit" className="btn-hero flex-1">Send Details</button>
                  <button type="button" className="modal-cancel btn-outline flex-1" onClick={closeContactModal}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
