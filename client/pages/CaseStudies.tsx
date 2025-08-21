import { Link } from 'react-router-dom';

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-serif text-4xl lg:text-5xl xl:text-[64px] font-bold text-text-primary mb-8">
            Case Studies
          </h1>
          <p className="text-xl lg:text-[22px] text-text-secondary mb-12">
            This page is under construction. Please continue prompting to build out this section.
          </p>
          <Link 
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-button rounded-full border border-white shadow-button hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
