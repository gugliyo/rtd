import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const FAQSection = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqs = [
    {
      id: 1,
      question: "What kind of results can I expect from Right To Digital?",
      answer: "Our clients typically see significant improvements in conversion rates, customer acquisition costs, and overall ROI within the first 3-6 months. We focus on measurable, data-driven results that directly impact your bottom line."
    },
    {
      id: 2,
      question: "How quickly can you start working on my D2C growth challenges?",
      answer: "We can begin our discovery process within 48 hours of our initial consultation. Most clients see initial strategy implementation within 2 weeks, with full campaign execution starting within 3-4 weeks."
    },
    {
      id: 3,
      question: "Do you work with brands in specific industries or any D2C business?",
      answer: "While we work across various D2C industries, we specialize in e-commerce brands with annual revenues between $1M-$50M. Our expertise spans fashion, beauty, health & wellness, home goods, and technology products."
    },
    {
      id: 4,
      question: "What makes your approach different from other D2C agencies?",
      answer: "Our data-driven funnel optimization approach combined with predictive analytics sets us apart. We don't just run ads - we engineer complete growth systems that scale sustainably with your business."
    },
    {
      id: 5,
      question: "What's included in your D2C growth consultation?",
      answer: "Our consultation includes a comprehensive audit of your current growth strategies, identification of key opportunities, competitive analysis, and a customized roadmap with projected outcomes and timeline for implementation."
    }
  ];

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Decorative blur elements */}
      <div 
        className="absolute w-[272px] h-[272px] rounded-full opacity-50 blur-decoration"
        style={{
          background: 'rgba(248, 150, 0, 0.50)',
          left: '-63px',
          top: '400px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 lg:space-y-8 mb-16 lg:mb-24">
          {/* Badge */}
          <div className="inline-flex items-center justify-center px-6 py-3 bg-white rounded-2xl shadow-soft">
            <span className="text-lg lg:text-xl font-normal text-text-primary capitalize">
              F.A.Qs
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-[64px] font-bold leading-tight text-text-primary capitalize">
            Frequently Asked Questions
          </h2>

          {/* Description */}
          <p className="text-xl lg:text-[22px] font-normal text-text-secondary leading-relaxed max-w-4xl mx-auto">
            Get the most unfiltered answers here...
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left side - FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white rounded-lg shadow-soft border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="text-base font-bold text-text-primary opacity-88 pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-6 h-6 bg-text-primary rounded-full flex items-center justify-center">
                    {openItems.includes(faq.id) ? (
                      <X className="w-4 h-4 text-white" />
                    ) : (
                      <Plus className="w-4 h-4 text-white" />
                    )}
                  </div>
                </button>
                
                {openItems.includes(faq.id) && (
                  <div className="px-8 pb-6">
                    <p className="text-base text-text-secondary leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side - Any Question? */}
          <div className="relative">
            {/* Decorative blob */}
            <div className="relative mx-auto max-w-sm">
              {/* Background blob shapes */}
              <svg
                className="absolute inset-0 w-full h-auto"
                viewBox="0 0 282 257"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M152.8 6.115C113.83 -12.2225 88.5681 14.8271 81.1875 32.8196L79.948 36.9151C82.6051 72.407 46.5186 85.3557 27.3289 86.7113C-2.19383 92.9224 -2.43986 123.189 2.23457 136.252C9.7754 157.325 17.2419 172.114 18.8411 178.768C17.0697 212.19 20.5632 225.968 22.5314 228.679C43.7878 267.129 81.5769 258.256 97.8143 249.013C126.156 227.422 148.987 229.172 156.86 232.746C185.202 252.858 210.739 254.189 219.965 252.34C267.791 236.369 259.328 197.87 249.118 180.617C236.423 146.9 254.408 113.577 264.987 101.13C294.509 55.8776 279.01 28.5439 267.57 20.5336C255.761 6.33681 221.072 19.9174 201.882 29.0369C188.228 33.1037 160.427 13.7556 152.8 6.115Z"
                  fill="#212123"
                />
              </svg>

              {/* Question mark */}
              <div className="relative z-10 flex items-center justify-center h-64">
                <span className="text-8xl lg:text-9xl font-bold text-white">
                  ?
                </span>
              </div>
            </div>

            {/* Content below blob */}
            <div className="text-center mt-8 space-y-4">
              <h3 className="text-2xl lg:text-3xl font-bold text-text-primary">
                Any Question?
              </h3>
              <p className="text-base font-bold text-text-primary">
                You can ask anything you want to know Feedback
              </p>
              
              {/* Question input */}
              <div className="mt-6">
                <label className="block text-xs font-bold text-text-primary text-left mb-2">
                  Let me know
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter Here"
                    className="w-full px-4 py-3 text-xs font-bold text-text-primary border border-text-primary/70 bg-transparent rounded-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-text-primary font-bold">
                    ×
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
