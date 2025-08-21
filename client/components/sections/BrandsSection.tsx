const BrandsSection = () => {
  // Sample brand logos - in a real app these would be actual brand images
  const brands = [
    { name: 'Amazon', logo: 'https://api.builder.io/api/v1/image/assets/TEMP/ead7d8e5b7f5cdda12b72cfed37f39ccdf2dede0?width=200' },
    { name: 'Brand 2', logo: 'https://api.builder.io/api/v1/image/assets/TEMP/ead7d8e5b7f5cdda12b72cfed37f39ccdf2dede0?width=200' },
    { name: 'Brand 3', logo: 'https://api.builder.io/api/v1/image/assets/TEMP/ead7d8e5b7f5cdda12b72cfed37f39ccdf2dede0?width=200' },
    { name: 'Brand 4', logo: 'https://api.builder.io/api/v1/image/assets/TEMP/ead7d8e5b7f5cdda12b72cfed37f39ccdf2dede0?width=200' },
    { name: 'Brand 5', logo: 'https://api.builder.io/api/v1/image/assets/TEMP/ead7d8e5b7f5cdda12b72cfed37f39ccdf2dede0?width=200' },
    { name: 'Brand 6', logo: 'https://api.builder.io/api/v1/image/assets/TEMP/ead7d8e5b7f5cdda12b72cfed37f39ccdf2dede0?width=200' },
    { name: 'Brand 7', logo: 'https://api.builder.io/api/v1/image/assets/TEMP/ead7d8e5b7f5cdda12b72cfed37f39ccdf2dede0?width=200' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 lg:space-y-8 mb-12 lg:mb-16">
          {/* Badge */}
          <div className="inline-flex items-center justify-center px-6 py-3 bg-white rounded-2xl shadow-soft">
            <span className="text-lg lg:text-xl font-normal text-text-primary capitalize">
              Our Top challengers
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-[64px] font-bold leading-tight text-text-primary capitalize">
            Brands that Challenged Us.
          </h2>

          {/* Description */}
          <p className="text-xl lg:text-[22px] font-normal text-text-secondary leading-relaxed max-w-4xl mx-auto">
            These innovative D2C brands trusted us with their toughest growth challenges. We delivered measurable, profitable results.
          </p>
        </div>

        {/* Brands Logo Grid */}
        <div className="mb-12 lg:mb-16">
          <div className="relative overflow-hidden">
            <div className="flex items-center justify-center gap-8 lg:gap-12 xl:gap-16 py-8">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/ead7d8e5b7f5cdda12b72cfed37f39ccdf2dede0?width=2710"
                alt="Brand logos"
                className="max-w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="inline-flex items-center justify-center px-8 lg:px-12 py-4 lg:py-5 text-lg lg:text-[19px] font-bold text-white bg-gradient-button rounded-full border border-white shadow-button hover:shadow-lg transition-all duration-200 hover:scale-105">
            View Case Studies →
          </button>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
