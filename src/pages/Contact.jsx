import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import Button from '../components/Button';

const Contact = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <PageWrapper>
      <div className="bg-secondary pt-24 pb-12">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-accent">Hubungi Kami</h1>
          <p className="mt-4 text-lg text-light/80 max-w-3xl mx-auto">
            Kami siap membantu. Kirimkan pesan atau kunjungi kami langsung.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="mb-4">
                <label htmlFor="name" className="block text-light/80 mb-2">Nama Lengkap</label>
                <input
                  id="name"
                  type="text"
                  {...register('name', { required: 'Nama wajib diisi' })}
                  className="w-full bg-tertiary p-3 rounded-md border border-transparent focus:outline-none focus:ring-2 focus:ring-accent"
                />
                {errors.name && <p className="text-red-400 mt-1 text-sm">{errors.name.message}</p>}
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-light/80 mb-2">Alamat Email</label>
                <input
                  id="email"
                  type="email"
                  {...register('email', { 
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Format email tidak valid"
                    }
                  })}
                  className="w-full bg-tertiary p-3 rounded-md border border-transparent focus:outline-none focus:ring-2 focus:ring-accent"
                />
                {errors.email && <p className="text-red-400 mt-1 text-sm">{errors.email.message}</p>}
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-light/80 mb-2">Pesan Anda</label>
                <textarea
                  id="message"
                  rows="5"
                  {...register('message', { required: 'Pesan tidak boleh kosong' })}
                  className="w-full bg-tertiary p-3 rounded-md border border-transparent focus:outline-none focus:ring-2 focus:ring-accent"
                ></textarea>
                {errors.message && <p className="text-red-400 mt-1 text-sm">{errors.message.message}</p>}
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2">
                {isSubmitting ? 'Mengirim...' : <>Kirim Pesan <Send size={18} /></>}
              </Button>
              {isSuccess && <p className="text-green-400 mt-4 text-center">Pesan berhasil terkirim! Kami akan segera menghubungi Anda.</p>}
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-6">Informasi Kontak</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="text-accent mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg">Email</h3>
                  <a href="mailto:info@tokoikank.com" className="text-light/80 hover:text-accent transition">info@tokoikank.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-accent mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg">Telepon</h3>
                  <a href="tel:+6281234567890" className="text-light/80 hover:text-accent transition">+62 812 3456 7890</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-accent mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg">Alamat</h3>
                  <p className="text-light/80">Jl. Ikan Sehat No. 1, Jakarta Selatan, Indonesia</p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <div className="w-full h-64 bg-tertiary rounded-lg overflow-hidden">
                {/* Placeholder for Google Maps iframe */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.011392998399!2d106.8249641750015!3d-6.26226399372868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3d2dee86539%3A0x1335272357253723!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1703145452123!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Contact;