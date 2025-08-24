import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import { SERVICES_DATA } from '../utils/constants';
import { Check } from 'lucide-react';

/**
 * Services page component.
 */
const Services = () => {
  return (
    <main className="bg-background py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-serif font-bold text-center text-primary-dark mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Layanan Kami
        </motion.h1>

        {/* Service Cards */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-primary-dark mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Jelajahi Penawaran Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Section (Simple Placeholder) */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-primary-dark mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Harga & Paket
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <motion.div
              className="bg-white rounded-lg shadow-md p-8 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-2xl font-bold text-primary-dark mb-4">Basic</h3>
              <p className="text-4xl font-bold text-secondary mb-6">Rp 250rb<span className="text-lg font-normal text-text-light">/pasang</span></p>
              <ul className="text-left text-text-light space-y-2 mb-8">
                <li className="flex items-center"><Check size={20} className="text-primary mr-2" /> Koleksi Standar</li>
                <li className="flex items-center"><Check size={20} className="text-primary mr-2" /> Garansi 1 Bulan</li>
                <li className="flex items-center"><Check size={20} className="text-primary mr-2" /> Dukungan Email</li>
              </ul>
              <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-colors duration-300">Pilih Paket</button>
            </motion.div>

            {/* Premium Plan */}
            <motion.div
              className="bg-primary text-white rounded-lg shadow-lg p-8 text-center scale-105"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4">Premium</h3>
              <p className="text-4xl font-bold text-accent mb-6">Rp 500rb<span className="text-lg font-normal text-gray-200">/pasang</span></p>
              <ul className="text-left text-gray-200 space-y-2 mb-8">
                <li className="flex items-center"><Check size={20} className="text-accent mr-2" /> Semua Koleksi</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2" /> Garansi 6 Bulan</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2" /> Dukungan Prioritas</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2" /> Kustomisasi Dasar</li>
              </ul>
              <button className="bg-secondary text-white px-6 py-3 rounded-md hover:bg-secondary-dark transition-colors duration-300">Pilih Paket</button>
            </motion.div>

            {/* Custom Plan */}
            <motion.div
              className="bg-white rounded-lg shadow-md p-8 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-2xl font-bold text-primary-dark mb-4">Custom</h3>
              <p className="text-4xl font-bold text-secondary mb-6">Hubungi Kami</p>
              <ul className="text-left text-text-light space-y-2 mb-8">
                <li className="flex items-center"><Check size={20} className="text-primary mr-2" /> Desain Eksklusif</li>
                <li className="flex items-center"><Check size={20} className="text-primary mr-2" /> Material Pilihan</li>
                <li className="flex items-center"><Check size={20} className="text-primary mr-2" /> Konsultasi Personal</li>
                <li className="flex items-center"><Check size={20} className="text-primary mr-2" /> Garansi Seumur Hidup</li>
              </ul>
              <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition-colors duration-300">Hubungi Kami</button>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section>
          <motion.h2
            className="text-3xl font-semibold text-primary-dark mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Mengapa Memilih Kami?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="flex items-start p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Check size={24} className="text-primary-dark mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-text mb-2">Kualitas Premium</h3>
                <p className="text-text-light text-sm">Setiap sandal dibuat dengan bahan terbaik dan pengerjaan tangan ahli.</p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-start p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Check size={24} className="text-primary-dark mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-text mb-2">Desain Otentik</h3>
                <p className="text-text-light text-sm">Perpaduan sempurna antara tradisi Arab dan sentuhan modern.</p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-start p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Check size={24} className="text-primary-dark mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-text mb-2">Kenyamanan Maksimal</h3>
                <p className="text-text-light text-sm">Didesain untuk kenyamanan sepanjang hari, setiap hari.</p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-start p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Check size={24} className="text-primary-dark mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-text mb-2">Pilihan Beragam</h3>
                <p className="text-text-light text-sm">Dari klasik hingga modern, temukan gaya Anda.</p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-start p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Check size={24} className="text-primary-dark mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-text mb-2">Layanan Pelanggan</h3>
                <p className="text-text-light text-sm">Tim kami siap membantu Anda dengan sepenuh hati.</p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-start p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Check size={24} className="text-primary-dark mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-text mb-2">Garansi Produk</h3>
                <p className="text-text-light text-sm">Kami menjamin kualitas produk kami dengan garansi.</p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Services;