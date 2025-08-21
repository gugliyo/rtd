import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-serif text-4xl lg:text-5xl xl:text-[64px] font-bold text-text-primary mb-8">
            About Right To Digital
          </h1>
          <p className="text-xl lg:text-[22px] text-text-secondary mb-12 max-w-4xl mx-auto">
            Learn more about our D2C growth engineering approach and the team behind our data-driven methodology. This page is currently being built with detailed company information, team profiles, and our growth philosophy.
          </p>
          <div className="space-y-4 mb-12">
            <p className="text-lg text-text-secondary">
              Please continue prompting to build out this section with:
            </p>
            <ul className="text-base text-text-secondary space-y-2 max-w-2xl mx-auto">
              <li>• Company story and mission</li>
              <li>• Team member profiles</li>
              <li>• Core values and methodology</li>
              <li>• Company achievements and milestones</li>
            </ul>
          </div>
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
