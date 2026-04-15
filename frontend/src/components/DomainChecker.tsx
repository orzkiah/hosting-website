import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Globe, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { apiClient } from '../utils/api';
import { DomainCheckResponse, DomainSuggestion } from '../types';

const DomainChecker = () => {
  const [domain, setDomain] = useState('');
  const [tld, setTld] = useState('.com');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DomainCheckResponse | null>(null);
  const [suggestions, setSuggestions] = useState<DomainSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const extensions = [
    { tld: '.com', price: 120000, popular: true },
    { tld: '.id', price: 85000, popular: true },
    { tld: '.net', price: 140000, popular: false },
    { tld: '.org', price: 160000, popular: false },
    { tld: '.co.id', price: 95000, popular: true },
    { tld: '.web.id', price: 55000, popular: false },
    { tld: '.sch.id', price: 45000, popular: false },
    { tld: '.ac.id', price: 65000, popular: false },
  ];

  const handleCheck = async (e?: React.FormEvent) => {
    e?.preventDefault();
    
    if (!domain.trim()) {
      return;
    }

    setIsLoading(true);
    setResult(null);
    setShowSuggestions(false);

    try {
      const response = await apiClient.checkDomain({ domain: domain.trim(), tld });
      if (response.success && response.data) {
        setResult(response.data);
        
        // Get suggestions if domain is not available
        if (!response.data.available) {
          const suggestionsResponse = await apiClient.getDomainSuggestions(domain);
          if (suggestionsResponse.success && suggestionsResponse.data) {
            setSuggestions(suggestionsResponse.data);
            setShowSuggestions(true);
          }
        }
      }
    } catch (error) {
      console.error('Domain check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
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
            Cek Ketersediaan Domain
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
            Temukan domain sempurna untuk website Anda. Cek ketersediaan domain secara instan.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="card p-8">
            <form onSubmit={handleCheck} className="space-y-6">
              {/* Domain Input */}
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 text-secondary-400 w-5 h-5" />
                    <input
                      type="text"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      placeholder="Masukkan nama domain..."
                      className="input-field pl-12 text-lg h-14"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* TLD Selector */}
                <div className="lg:w-48">
                  <select
                    value={tld}
                    onChange={(e) => setTld(e.target.value)}
                    className="input-field text-lg h-14 appearance-none bg-white dark:bg-secondary-800 cursor-pointer"
                    disabled={isLoading}
                  >
                    {extensions.map((ext) => (
                      <option key={ext.tld} value={ext.tld}>
                        {ext.tld} {ext.popular && '•'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Check Button */}
                <motion.button
                  type="submit"
                  disabled={isLoading || !domain.trim()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary text-lg px-8 h-14 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Search className="w-5 h-5 mr-2" />
                      Cek Domain
                    </>
                  )}
                </motion.button>
              </div>

              {/* Popular Extensions */}
              <div className="flex flex-wrap gap-3">
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  Populer:
                </span>
                {extensions.filter(ext => ext.popular).map((ext) => (
                  <button
                    key={ext.tld}
                    type="button"
                    onClick={() => setTld(ext.tld)}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors duration-200 ${
                      tld === ext.tld
                        ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                        : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200 dark:bg-secondary-800 dark:text-secondary-300 dark:hover:bg-secondary-700'
                    }`}
                  >
                    {ext.tld}
                  </button>
                ))}
              </div>
            </form>

            {/* Results */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-8"
              >
                <div className={`p-6 rounded-xl border-2 ${
                  result.available
                    ? 'bg-accent-50 border-accent-200 dark:bg-accent-900/20 dark:border-accent-800'
                    : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800'
                }`}>
                  <div className="flex items-center gap-3 mb-4">
                    {result.available ? (
                      <CheckCircle className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                    )}
                    <h3 className={`text-xl font-semibold ${
                      result.available
                        ? 'text-accent-700 dark:text-accent-400'
                        : 'text-red-700 dark:text-red-400'
                    }`}>
                      {result.available ? 'Domain Tersedia!' : 'Domain Tidak Tersedia'}
                    </h3>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-secondary-700 dark:text-secondary-300">
                      <span className="font-semibold">{result.domain}</span>
                      {result.price && (
                        <>
                          {' - '}
                          <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                            {formatPrice(result.price)}
                          </span>
                          <span className="text-secondary-600 dark:text-secondary-400">/tahun</span>
                        </>
                      )}
                    </p>
                      
                    {!result.available && result.suggestedAlternatives && result.suggestedAlternatives.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-2">
                          Alternatif yang tersedia:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {result.suggestedAlternatives.map((alt, index) => (
                            <button
                              key={index}
                              onClick={() => {
                                const parts = alt.split('.');
                                if (parts.length >= 2) {
                                  setDomain(parts.slice(0, -1).join('.'));
                                  setTld('.' + parts[parts.length - 1]);
                                }
                              }}
                              className="px-3 py-1 bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400 rounded-lg text-sm hover:bg-primary-200 dark:hover:bg-primary-900/30 transition-colors duration-200"
                            >
                              {alt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-8"
              >
                <h4 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                  Sarangan Domain Lainnya
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {suggestions.slice(0, 6).map((suggestion, index) => (
                    <div
                      key={index}
                      className="p-4 border border-secondary-200 dark:border-secondary-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-600 transition-colors duration-200 cursor-pointer"
                      onClick={() => {
                        const parts = suggestion.domain.split('.');
                        if (parts.length >= 2) {
                          setDomain(parts.slice(0, -1).join('.'));
                          setTld('.' + parts[parts.length - 1]);
                          setShowSuggestions(false);
                        }
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-secondary-900 dark:text-white">
                          {suggestion.domain}
                        </span>
                        {suggestion.premium && (
                          <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs rounded-full font-semibold">
                            Premium
                          </span>
                        )}
                      </div>
                      <div className="text-primary-600 dark:text-primary-400 font-semibold">
                        {formatPrice(suggestion.price)}
                        <span className="text-secondary-600 dark:text-secondary-400 font-normal">/tahun</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DomainChecker;
