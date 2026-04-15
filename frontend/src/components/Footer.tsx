import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Globe,
  Shield,
  Headphones,
  Zap
} from 'lucide-react';
import { COMPANY_INFO, NAVIGATION_ITEMS } from '../utils/constants';

const Footer = () => {
  const footerLinks = [
    {
      title: 'Layanan',
      links: [
        { label: 'Shared Hosting', href: '/hosting/shared' },
        { label: 'Cloud Hosting', href: '/hosting/cloud' },
        { label: 'VPS Hosting', href: '/hosting/vps' },
        { label: 'Dedicated Server', href: '/hosting/dedicated' },
      ],
    },
    {
      title: 'Domain',
      links: [
        { label: 'Cek Domain', href: '/domain/check' },
        { label: 'Transfer Domain', href: '/domain/transfer' },
        { label: 'Harga Domain', href: '/domain/pricing' },
        { label: 'Domain Extensions', href: '/domain/extensions' },
      ],
    },
    {
      title: 'Perusahaan',
      links: [
        { label: 'Tentang Kami', href: '/about' },
        { label: 'Karir', href: '/careers' },
        { label: 'Blog', href: '/blog' },
        { label: 'Kontak', href: '/contact' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Knowledge Base', href: '/support/kb' },
        { label: 'Ticket Support', href: '/support/ticket' },
        { label: 'Live Chat', href: '/support/chat' },
        { label: 'Status Server', href: '/status' },
      ],
    },
  ];

  const features = [
    { icon: <Globe className="w-5 h-5" />, label: 'Global Network' },
    { icon: <Shield className="w-5 h-5" />, label: 'SSL Security' },
    { icon: <Headphones className="w-5 h-5" />, label: '24/7 Support' },
    { icon: <Zap className="w-5 h-5" />, label: 'Lightning Fast' },
  ];

  return (
    <footer className="bg-secondary-900 text-white">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-2xl font-bold">{COMPANY_INFO.name}</span>
            </div>
            <p className="text-secondary-300 mb-6 leading-relaxed">
              {COMPANY_INFO.description}. Kami berkomitmen untuk memberikan layanan hosting terbaik 
              dengan performa tinggi dan support yang handal.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-secondary-300">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{COMPANY_INFO.contact.email}</span>
              </div>
              <div className="flex items-center gap-3 text-secondary-300">
                <Phone className="w-4 h-4" />
                <span className="text-sm">{COMPANY_INFO.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-secondary-300">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{COMPANY_INFO.contact.address}</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-3">
              {Object.entries(COMPANY_INFO.social).map(([platform, url]) => {
                const IconComponent = {
                  facebook: Facebook,
                  twitter: Twitter,
                  instagram: Instagram,
                  linkedin: Linkedin,
                }[platform];

                return (
                  <motion.a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-secondary-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                  >
                    {IconComponent && <IconComponent className="w-5 h-5" />}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-secondary-300 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Features Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 pt-8 border-t border-secondary-800"
        >
          <div className="flex flex-wrap justify-center items-center gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-secondary-300">
                <span className="text-primary-400">{feature.icon}</span>
                <span className="text-sm">{feature.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-secondary-800">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <div className="text-secondary-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
              <a href="/privacy" className="text-secondary-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="/terms" className="text-secondary-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="/sla" className="text-secondary-400 hover:text-white transition-colors duration-200">
                SLA
              </a>
              <a href="/cookies" className="text-secondary-400 hover:text-white transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
