import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-serif text-4xl lg:text-5xl xl:text-[64px] font-bold text-text-primary mb-8">
            Page Under Construction
          </h1>
          <p className="text-xl lg:text-[22px] text-text-secondary mb-12">
            This page is currently being built. Please continue prompting to add content to this section, or return to the homepage.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-button rounded-full border border-white shadow-button hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            �� Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
