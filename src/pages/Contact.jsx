import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import * as LucideIcons from 'lucide-react';
import { SOCIAL_LINKS } from '../utils/constants';

/**
 * Contact page component with a form, map, and social links.
 */
const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form data submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  return (
    <main className="bg-background py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-serif font-bold text-center text-primary-dark mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.section
            className="bg-white p-8 rounded-lg shadow-md"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-semibold text-primary-dark mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                id="name"
                label="Nama Lengkap"
                placeholder="Nama Anda"
                required
                {...register('name', { required: 'Nama lengkap wajib diisi' })}
                error={errors.name?.message}
              />
              <Input
                id="email"
                label="Email"
                type="email"
                placeholder="email@contoh.com"
                required
                {...register('email', {
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: 'Format email tidak valid',
                  },
                })}
                error={errors.email?.message}
              />
              <Input
                id="subject"
                label="Subjek"
                placeholder="Subjek pesan Anda"
                required
                {...register('subject', { required: 'Subjek wajib diisi' })}
                error={errors.subject?.message}
              />
              <Textarea
                id="message"
                label="Pesan Anda"
                placeholder="Tulis pesan Anda di sini..."
                rows={5}
                required
                {...register('message', { required: 'Pesan wajib diisi' })}
                error={errors.message?.message}
              />
              <Button type="submit" variant="primary" size="large" className="w-full mt-4">
                Kirim Pesan
              </Button>
            </form>
          </motion.section>

          {/* Contact Info & Map */}
          <motion.section
            className="flex flex-col gap-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            {/* Info */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-3xl font-semibold text-primary-dark mb-6">Informasi Kontak</h2>
              <div className="space-y-4 text-text-light">
                <div className="flex items-center">
                  <LucideIcons.MapPin size={24} className="text-primary-dark mr-4" />
                  <p>Jl. Contoh No. 123, Kota Fiktif, Kode Pos 12345, Indonesia</p>
                </div>
                <div className="flex items-center">
                  <LucideIcons.Phone size={24} className="text-primary-dark mr-4" />
                  <p>+62 812 3456 7890</p>
                </div>
                <div className="flex items-center">
                  <LucideIcons.Mail size={24} className="text-primary-dark mr-4" />
                  <p>info@tokosandal.com</p>
                </div>
                <div className="flex items-center">
                  <LucideIcons.Clock size={24} className="text-primary-dark mr-4" />
                  <p>Senin - Jumat: 09:00 - 17:00 WIB</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-3xl font-semibold text-primary-dark mb-6">Ikuti Kami</h2>
              <div className="flex space-x-6 justify-center md:justify-start">
                {SOCIAL_LINKS.map((social) => {
                  const IconComponent = LucideIcons[social.icon];
                  return IconComponent ? (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:text-primary transition-colors duration-300"
                      aria-label={social.name}
                    >
                      <IconComponent size={36} />
                    </a>
                  ) : null;
                })}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white p-4 rounded-lg shadow-md overflow-hidden">
              <h2 className="text-3xl font-semibold text-primary-dark mb-4">Lokasi Kami</h2>
              <div className="aspect-w-16 aspect-h-9 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.309062327078!2d106.82029531476906!3d-6.22237099549429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f40000000001%3A0x123456789abcdef0!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location on Google Maps"
                  className="rounded-md"
                ></iframe>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  );
};

export default Contact;