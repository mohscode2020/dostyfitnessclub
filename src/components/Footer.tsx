import { Phone, MapPin, Clock, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
              Dosty Fitness
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Transform your body and mind with professional training,
              state-of-the-art equipment, and a motivating community.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#about" className="hover:text-orange-500 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-orange-500 transition-colors">Programs</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-orange-500 transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#membership" className="hover:text-orange-500 transition-colors">Membership</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <Phone size={20} className="text-orange-500 flex-shrink-0 mt-1" />
                <a href="tel:+971561026830" className="hover:text-orange-500 transition-colors">
                  +971 56 102 6830
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={20} className="text-orange-500 flex-shrink-0 mt-1" />
                <span>Dubai, UAE</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Mail size={20} className="text-orange-500 flex-shrink-0 mt-1" />
                <a href="mailto:info@dostyfitness.com" className="hover:text-orange-500 transition-colors">
                  info@dostyfitness.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Opening Hours</h4>
            <div className="flex items-start gap-3 text-gray-400">
              <Clock size={20} className="text-orange-500 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-white mb-2">Open Daily</p>
                <p>6:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              2026 Dosty Fitness. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
