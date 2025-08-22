import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import AnimatedText from '../components/AnimatedText';
import Button from '../components/Button';
import Card from '../components/Card';
import { services, testimonials } from '../utils/constants';

const Home = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center bg-hero-pattern bg-cover bg-center">
        <div className="container mx-auto px-6 text-center">
          <AnimatedText text="Kualitas Premium Kesegaran Terjamin" className="text-4xl md:text-6xl lg:text-7xl font-black text-light mb-4" />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-lg md:text-xl text-light/80 max-w-3xl mx-auto mb-8"
          >
            Selamat datang di Toko Ikan K. Destinasi utama Anda untuk ikan hias dan konsumsi dengan kualitas terbaik di Indonesia.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <Link to="/gallery">
              <Button className="inline-flex items-center gap-2">
                Lihat Galeri <ArrowRight size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="py-20 bg-primary"
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">Layanan Kami</h2>
          <p className="text-center text-light/70 max-w-2xl mx-auto mb-12">Kami menyediakan berbagai jenis ikan dan layanan pendukung untuk semua kebutuhan akuatik Anda.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} icon={service.icon} title={service.title} description={service.description} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="py-20 bg-secondary"
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Apa Kata Mereka?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index} 
                className="bg-tertiary p-8 rounded-lg"
                whileHover={{ y: -5 }}
              >
                <testimonial.icon className="text-accent mb-4" size={28} />
                <p className="text-light/90 italic mb-6">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-light">{testimonial.name}</p>
                  <p className="text-sm text-light/60">{testimonial.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="py-20 bg-primary"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Menambah Koleksi Anda?</h2>
          <p className="text-light/70 max-w-2xl mx-auto mb-8">Hubungi kami sekarang untuk konsultasi atau kunjungi galeri kami untuk melihat koleksi ikan terbaru.</p>
          <Link to="/contact">
            <Button variant="secondary" className="inline-flex items-center gap-2">
              Hubungi Kami Sekarang
            </Button>
          </Link>
        </div>
      </motion.section>
    </PageWrapper>
  );
};

export default Home;