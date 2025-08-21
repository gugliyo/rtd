import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex flex-col space-y-6">
              <Link to="/" className="flex items-center">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/4ecf8c9ad2d29eaf835b6b440391b07abb6d57ef?width=225"
                  alt="Right To Digital"
                  className="h-8 w-auto"
                />
              </Link>
              <p className="text-lg text-text-primary leading-relaxed max-w-sm">
                Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam
              </p>
              <div className="flex items-center space-x-6">
                <a href="#" className="text-brand-primary hover:text-brand-primary/80 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-brand-primary hover:text-brand-primary/80 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-brand-primary hover:text-brand-primary/80 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-brand-primary hover:text-brand-primary/80 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="text-brand-primary hover:text-brand-primary/80 transition-colors">
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-xl font-bold text-text-primary mb-10">Product</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/features" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Case studies
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/updates" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Updates
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-xl font-bold text-text-primary mb-10">Company</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Contact us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-xl font-bold text-text-primary mb-10">Support</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/getting-started" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Getting started
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  Help center
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h3 className="text-xl font-bold text-text-primary mb-6">Contacts us</h3>
            </div>
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-text-primary" />
                <a href="mailto:contact@company.com" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  contact@company.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-text-primary" />
                <a href="tel:+14146875892" className="text-lg text-text-primary hover:text-brand-primary transition-colors">
                  (414) 687 - 5892
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-text-primary mt-1" />
                <div className="text-lg text-text-primary leading-relaxed">
                  <p>794 Mcallister St</p>
                  <p>San Francisco, 94102</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-lg text-text-primary">
              Copyright © 2025 RTD
            </p>
            <div className="text-lg text-text-primary text-center md:text-right">
              <span>All Rights Reserved | </span>
              <Link to="/terms" className="text-blue-600 hover:text-blue-800 underline">
                Terms and Conditions
              </Link>
              <span> | </span>
              <Link to="/privacy" className="text-blue-600 hover:text-blue-800 underline">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
