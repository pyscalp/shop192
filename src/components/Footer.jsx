import React from 'react';
import { Link } from 'react-router-dom';
import { Fish, Mail, Phone, MapPin } from 'lucide-react';
import { navLinks } from '../utils/constants';

const Footer = () => {
  const socialLinks = [
    { icon: Mail, text: 'info@tokoikank.com', href: 'mailto:info@tokoikank.com' },
    { icon: Phone, text: '+62 812 3456 7890', href: 'tel:+6281234567890' },
    { icon: MapPin, text: 'Jl. Ikan Sehat No. 1, Jakarta', href: '#' },
  ];

  return (
    <footer className="bg-secondary border-t border-tertiary/50">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-accent">
              <Fish size={28} />
              <span className="text-light">Toko Ikan K.</span>
            </Link>
            <p className="mt-4 text-light/70">
              Menyediakan ikan kualitas premium dengan kesegaran terjamin sejak 2023.
            </p>
          </div>

          <div className="col-span-1">
            <h3 className="font-bold text-lg text-light">Navigasi</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-light/70 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="font-bold text-lg text-light">Layanan</h3>
            <ul className="mt-4 space-y-2">
              <li><span className="text-light/70">Ikan Air Tawar</span></li>
              <li><span className="text-light/70">Ikan Air Laut</span></li>
              <li><span className="text-light/70">Ikan Konsumsi</span></li>
              <li><span className="text-light/70">Aquascaping</span></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="font-bold text-lg text-light">Kontak Kami</h3>
            <ul className="mt-4 space-y-3">
              {socialLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="flex items-center gap-3 text-light/70 hover:text-accent transition-colors">
                    <link.icon size={20} />
                    <span>{link.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-tertiary/50 pt-8 text-center text-light/50">
          <p>&copy; {new Date().getFullYear()} Toko Ikan Kontol. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;