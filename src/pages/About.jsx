import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Globe, Heart } from 'lucide-react'; // Using valid Lucide icons

/**
 * About page component.
 */
const About = () => {
  return (
    <main className="bg-background py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-serif font-bold text-center text-primary-dark mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Tentang Kami
        </motion.h1>

        {/* Company Story */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-primary-dark mb-6 text-center md:text-left"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Kisah Kami
          </motion.h2>
          <motion.p
            className="text-lg text-text-light leading-relaxed mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Toko Sandal Arab didirikan dengan semangat untuk melestarikan dan memperkenalkan keindahan serta kenyamanan sandal tradisional Arab kepada dunia. Berawal dari kecintaan terhadap kerajinan tangan berkualitas tinggi dan warisan budaya yang kaya, kami memulai perjalanan ini dengan visi untuk menjadi jembatan antara tradisi dan gaya hidup modern.
          </motion.p>
          <motion.p
            className="text-lg text-text-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Setiap pasang sandal yang kami tawarkan adalah hasil dari dedikasi pengrajin terampil, menggunakan bahan-bahan pilihan terbaik untuk memastikan kualitas, daya tahan, dan kenyamanan yang tak tertandingi. Kami percaya bahwa sandal bukan hanya alas kaki, tetapi juga sebuah karya seni yang menceritakan kisah.
          </motion.p>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-semibold text-primary-dark mb-4">Misi Kami</h2>
            <p className="text-lg text-text-light leading-relaxed">
              Menyediakan sandal Arab otentik dan berkualitas tinggi yang memadukan tradisi, kenyamanan, dan gaya modern, sambil memberdayakan pengrajin lokal dan mempromosikan warisan budaya.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-semibold text-primary-dark mb-4">Visi Kami</h2>
            <p className="text-lg text-text-light leading-relaxed">
              Menjadi destinasi utama bagi para pencari sandal Arab premium di seluruh dunia, dikenal karena kualitas tak tertandingi, desain inovatif, dan komitmen terhadap kepuasan pelanggan.
            </p>
          </motion.div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-primary-dark mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Nilai-Nilai Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Users size={48} className="text-primary-dark mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Kualitas</h3>
              <p className="text-text-light text-sm">Komitmen pada bahan terbaik dan pengerjaan detail.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Building size={48} className="text-primary-dark mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Integritas</h3>
              <p className="text-text-light text-sm">Berbisnis dengan kejujuran dan transparansi.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Globe size={48} className="text-primary-dark mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Inovasi</h3>
              <p className="text-text-light text-sm">Menggabungkan tradisi dengan desain kontemporer.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Heart size={48} className="text-primary-dark mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Kepuasan Pelanggan</h3>
              <p className="text-text-light text-sm">Prioritas utama kami adalah kebahagiaan Anda.</p>
            </motion.div>
          </div>
        </section>

        {/* Team Section (Placeholder) */}
        <section>
          <motion.h2
            className="text-3xl font-semibold text-primary-dark mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Tim Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 flex items-center justify-center text-gray-500 text-sm">
                <Users size={64} />
              </div>
              <h3 className="text-xl font-semibold text-text">Pendiri</h3>
              <p className="text-text-light text-sm">Visi di balik Toko Sandal Arab.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 flex items-center justify-center text-gray-500 text-sm">
                <Users size={64} />
              </div>
              <h3 className="text-xl font-semibold text-text">Kepala Produksi</h3>
              <p className="text-text-light text-sm">Menjamin kualitas setiap sandal.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 flex items-center justify-center text-gray-500 text-sm">
                <Users size={64} />
              </div>
              <h3 className="text-xl font-semibold text-text">Manajer Pemasaran</h3>
              <p className="text-text-light text-sm">Menghubungkan kami dengan Anda.</p>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default About;