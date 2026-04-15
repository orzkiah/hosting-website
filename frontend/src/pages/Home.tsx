import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Shield, 
  Zap, 
  Headphones, 
  CheckCircle,
  Globe,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Star,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { COMPANY_INFO, HOSTING_PACKAGES, TESTIMONIALS, FAQS } from '../utils/constants';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DomainChecker from '../components/DomainChecker';
import FAQAccordion from '../components/FAQAccordion';

const Home = () => {
  const features = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Uptime 99.9%',
      description: 'Garansi ketersediaan website Anda hampir 100% setiap waktu',
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: 'SSD Storage',
      description: 'Penyimpanan super cepat dengan teknologi SSD terbaru',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Free SSL',
      description: 'Sertifikat SSL gratis untuk keamanan website Anda',
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: 'Support 24/7',
      description: 'Tim support siap membantu Anda kapan saja',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-secondary-900 dark:via-secondary-900 dark:to-primary-900 pt-32 pb-20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-secondary-900 dark:text-white mb-6">
                <span className="text-gradient">Hosting Cepat,</span>
                <br />
                Aman, dan Terjangkau
              </h1>
              <p className="text-lg text-secondary-600 dark:text-secondary-300 mb-8 leading-relaxed">
                {COMPANY_INFO.description}. Dapatkan performa terbaik untuk website Anda dengan 
                infrastruktur enterprise dan support profesional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2"
                >
                  Mulai Sekarang
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary text-lg px-8 py-4"
                >
                  Lihat Paket
                </motion.button>
              </div>
              
              {/* Trust Indicators */}
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {[
                  { number: '10K+', label: 'Pelanggan' },
                  { number: '99.9%', label: 'Uptime' },
                  { number: '24/7', label: 'Support' },
                  { number: '30Hr', label: 'Garansi' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      {stat.number}
                    </div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <div className="bg-white dark:bg-secondary-800 rounded-3xl shadow-2xl p-8 border border-secondary-100 dark:border-secondary-700">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {features.slice(0, 4).map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg text-primary-600 dark:text-primary-400">
                          {feature.icon}
                        </div>
                        <div>
                          <div className="font-semibold text-secondary-900 dark:text-white text-sm">
                            {feature.title}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="h-2 bg-secondary-100 dark:bg-secondary-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '85%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                    ></motion.div>
                  </div>
                  <div className="mt-2 text-sm text-secondary-600 dark:text-secondary-400">
                    Server Performance: 85%
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-4 -right-4 w-20 h-20 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20 animate-bounce-soft"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent-200 dark:bg-accent-800 rounded-full opacity-20 animate-bounce-soft" style={{ animationDelay: '1s' }}></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white dark:bg-secondary-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
              Mengapa Memilih {COMPANY_INFO.name}?
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Kami menyediakan solusi hosting terbaik dengan teknologi terkini dan support yang handal
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center group"
              >
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 dark:text-secondary-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hosting Packages Section */}
      <section className="section-padding bg-secondary-50 dark:bg-secondary-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
              Paket Hosting Terbaik untuk Anda
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Pilih paket yang sesuai dengan kebutuhan website Anda
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            {HOSTING_PACKAGES.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative ${
                  pkg.popular
                    ? 'lg:scale-105 z-10'
                    : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Paling Populer
                    </span>
                  </div>
                )}
                <div className={`card h-full ${
                  pkg.popular
                    ? 'border-2 border-primary-600 shadow-large'
                    : ''
                }`}>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                      {pkg.description}
                    </p>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                        Rp {pkg.price.monthly.toLocaleString('id-ID')}
                      </span>
                      <span className="text-secondary-600 dark:text-secondary-300">/bulan</span>
                    </div>
                    <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                      pkg.popular
                        ? 'btn-primary'
                        : 'btn-outline'
                    }`}>
                      Pilih Paket
                    </button>
                  </div>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                        <span className="text-secondary-700 dark:text-secondary-300 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white dark:bg-secondary-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
              Apa Kata Pelanggan Kami
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Kepuasan pelanggan adalah prioritas utama kami
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 3).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-secondary-700 dark:text-secondary-300 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 dark:text-primary-400 font-semibold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-secondary-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    {testimonial.company && (
                      <div className="text-sm text-secondary-600 dark:text-secondary-400">
                        {testimonial.position} at {testimonial.company}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Checker Section */}
      <DomainChecker />

      {/* FAQ Section */}
      <FAQAccordion faqs={FAQS} />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Siap Memulai Website Anda?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Bergabunglah dengan ribuan pelanggan yang sudah mempercayai kami untuk hosting website mereka
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-secondary-50 transition-colors duration-300 inline-flex items-center gap-2"
            >
              Mulai Sekarang
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
