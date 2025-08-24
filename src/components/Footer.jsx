import React from 'react';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { NAV_LINKS, SOCIAL_LINKS } from '../utils/constants';

/**
 * Footer component with navigation links and social media icons.
 */
const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div>
          <h3 className="text-2xl font-serif font-bold text-primary-light mb-4">Toko Sandal Arab</h3>
          <p className="text-sm text-gray-300">
            Kenyamanan dan keindahan tradisi dalam setiap langkah. Kami berkomitmen menyediakan sandal Arab berkualitas tinggi.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-primary-light mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-300 hover:text-primary transition-colors duration-200">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="text-lg font-semibold text-primary-light mb-4">Hubungi Kami</h4>
          <p className="text-gray-300 text-sm mb-2">Jl. Contoh No. 123, Kota Fiktif, Indonesia</p>
          <p className="text-gray-300 text-sm mb-2">Email: info@tokosandal.com</p>
          <p className="text-gray-300 text-sm mb-4">Telepon: +62 812 3456 7890</p>

          <div className="flex space-x-4">
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = LucideIcons[social.icon];
              return IconComponent ? (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary transition-colors duration-200"
                  aria-label={social.name}
                >
                  <IconComponent size={24} />
                </a>
              ) : null;
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Toko Sandal Arab. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;